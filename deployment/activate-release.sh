#!/usr/bin/env bash
# Runs on the server via `ssh ... bash -s -- <activate|rollback> <sha>`.
# Publishes a static release into the document root without symlinks:
# new files first, then an atomic index.html swap, then stale-file removal.
set -euo pipefail
umask 022
action="${1:?Action required}"
sha="${2:?Commit required}"
[[ "$sha" =~ ^[0-9a-f]{40}$ ]]

root=/home/citymody/tunca.site
docroot="$root/cinecity"
releases="$root/cinecity-releases"
incoming="$root/cinecity-incoming"
state="$root/cinecity-deploy-state"
keep_releases=5

[[ "$(id -un)" == citymody && -d "$docroot" && ! -L "$docroot" ]]
install -d -m 700 "$releases" "$incoming" "$state"
exec 9>"$state/deploy.lock"
flock -n 9

current_revision() {
  [[ -f "$docroot/REVISION" ]] && cat "$docroot/REVISION" || true
}

# Refuse to overwrite a document root this pipeline does not manage.
assert_managed_docroot() {
  [[ -f "$docroot/REVISION" ]] && return 0
  [[ -z "$(ls -A "$docroot")" ]] && return 0
  echo 'Document root has unmanaged content; refusing to publish.' >&2
  return 1
}

publish() {
  local source="$releases/$1" temporary
  [[ "$(cat "$source/REVISION")" == "$1" && -f "$source/index.html" ]]
  rsync -a --exclude=/index.html "$source/" "$docroot/"
  temporary="$(mktemp "$docroot/.index.html.XXXXXX")"
  cp "$source/index.html" "$temporary"
  chmod 644 "$temporary"
  mv -f "$temporary" "$docroot/index.html"
  rsync -a --delete "$source/" "$docroot/"
}

prune_releases() {
  local active previous
  active="$(current_revision)"
  previous="$(cat "$state/$active.previous" 2>/dev/null || true)"
  ls -1t "$releases" | tail -n +"$((keep_releases + 1))" | while read -r old; do
    [[ "$old" =~ ^[0-9a-f]{40}$ && "$old" != "$active" && "$old" != "$previous" ]] || continue
    rm -rf -- "${releases:?}/$old"
    rm -f -- "$state/$old.previous"
  done
}

case "$action" in
  activate)
    assert_managed_docroot
    (cd "$incoming" && sha256sum --check --quiet "$sha.sha256")
    if [[ ! -d "$releases/$sha" ]]; then
      staging="$(mktemp -d "$releases/.staging-$sha.XXXXXX")"
      tar -xzf "$incoming/$sha.tar.gz" -C "$staging" --no-same-owner
      [[ "$(cat "$staging/REVISION")" == "$sha" && -f "$staging/index.html" && -f "$staging/.htaccess" ]]
      chmod 755 "$staging"
      mv "$staging" "$releases/$sha"
    fi
    previous="$(current_revision)"
    if [[ "$previous" != "$sha" ]]; then
      printf '%s\n' "$previous" > "$state/$sha.previous"
      publish "$sha"
    fi
    rm -f -- "$incoming/$sha.tar.gz" "$incoming/$sha.sha256"
    prune_releases
    current_revision
    ;;
  rollback)
    previous="$(cat "$state/$sha.previous" 2>/dev/null || true)"
    if [[ -z "$previous" || ! -d "$releases/$previous" ]]; then
      echo 'nothing-to-rollback'
    else
      publish "$previous"
      echo 'rollback-completed'
    fi
    ;;
  *) echo 'Expected activate or rollback' >&2; exit 2 ;;
esac
