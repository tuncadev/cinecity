import React, { useState, useEffect } from 'react'
import { Link, Navigate, NavLink, useNavigate } from 'react-router-dom';
import Logo from "../assets/images/logo-tuncatech.png"

export const Header = (setCategory, setSortCategory) => {

	const [hidden, setHidden] = useState("hidden");
	const [searchTerm, setSearchTerm] = useState("");
	
  const navigate = useNavigate();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
			e.target.value = "";
			e.target.blur();
      navigate(`/search/?term=${searchTerm}`);
    }
  };

	const [theme, setTheme] = useState(JSON.parse(localStorage.getItem("theme")) || "dark");
	
	useEffect(() => {
		localStorage.setItem("theme", JSON.stringify(theme));
		document.documentElement.setAttribute("data-theme", theme);
	}, [theme]);
	
	return (
		<header className='w-full bg-gray-100 border-b-1 border-b-gray-200 dark:border-b-gray-700 dark:bg-sky-900'>
			<nav className="bg-white border-gray-200 px-4 sm:px-2 dark:bg-gray-900">
				<div className="container flex flex-wrap items-center justify-around sm:justify-between mx-auto p-4">
					<Link 
						to="/" 
						onClick={() => {
							localStorage.setItem("sort", "");
							setCategory("movie");
							
						}} 
						className="flex items-center  rtl:space-x-reverse dark:bg-gray-100 dark:py-1 dark:px-4 dark:rounded">
							<img src={Logo} className="h-8" alt="Flowbite Logo" /><span className='ml-1 uppercase text-gray-600 text-xs font-bold'>- Cinetech</span>
					</Link>
					<div className="flex md:order-2 items-center mt-3" >
						
					{theme  === "dark" && (
						<i 
							onClick={()=>setTheme("light")}
							className="fa-regular fa-lightbulb mr-8 hover:cursor-pointer text-gray-700 dark:text-gray-100"
							title='Light Mode'
							></i>
					)}
					{theme  === "light" && (
						<i 
							onClick={()=>setTheme("dark")}
							className="fa-solid fa-moon mr-8 hover:cursor-pointer text-gray-700" 
							title='Dark Mode'
						></i>
					)}
					
						<button onClick={() => setHidden(!hidden)}  type="button" data-collapse-toggle="navbar-search" aria-controls="navbar-search" aria-expanded="false" className="md:hidden text-gray-500  hover:bg-gray-100  focus:outline-none focus:ring-4 focus:ring-gray-200  rounded-lg text-sm p-2.5 me-1">
							<svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
								<path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
							</svg>
							<span className="sr-only">Search</span>
						</button>
						<div className="relative hidden md:block">
							<div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
								<svg className="w-4 h-4 text-gray-500 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
									<path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
								</svg>
								<span className="sr-only">Search icon</span>
							</div>				
							<input 
								onChange={(e) => setSearchTerm(e.target.value)}
								onKeyDown={handleKeyDown}
								type="text" 
								id="search-navbar" 
								className=" dark:text-gray-100 block w-full p-2 ps-10 text-sm hover:border-1 hover:border-amber-300 border-gray-300 border-1 rounded   invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20 text-gray-700" 
								placeholder="Search..." 
							/>							
						</div>
						<button onClick={() => setHidden(!hidden)} data-collapse-toggle="navbar-search" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200" aria-controls="navbar-search" aria-expanded="false">
								<span className="sr-only">Open main menu</span>
								<svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
										<path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
								</svg>
						</button>
					</div>
					<div className={`${hidden ? "hidden" : ""} items-center justify-between  md:flex md:w-auto md:order-1`} id="navbar-search">
						<div className="relative mt-3 md:hidden">
							<div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
								<svg className="w-4 h-4 text-gray-500 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
									<path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
								</svg>
							</div>
							<input type="text" id="search-navbar" className="block w-full p-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 " placeholder="Search..." />
						</div>
						<ul className=" dark:py-1 dark:px-2 flex flex-col items-center p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white">
							<li className='mr-1 border-b border-b-gray-300 w-full sm:border-0 sm:w-auto'>
							<NavLink 
								to={'/movies/popular'} 
								className="navlink" 
								onClick={()=> localStorage.setItem("sort", "Popular")}>
									Popular
							</NavLink>
							</li>
							<li className='mr-1 border-b border-b-gray-300 w-full sm:border-0 sm:w-auto'>
							<NavLink 
								to={'/movies/toprated'} 
								className="navlink" 
								onClick={()=> localStorage.setItem("sort", "Top rated")}>
									Top Rated
							</NavLink>     
							</li>
							<li className='mr-1 border-b border-b-gray-300 w-full sm:border-0 sm:w-auto'>
							<NavLink 
								to={'/movies/upcoming'} 
								onClick={() => {
									localStorage.setItem("sort", "Upcoming");
									setCategory("movie");
									
								}} 
								className="navlink">
									Upcoming
								</NavLink>     
							</li>
							<li className='mr-1 border-b border-b-gray-300 w-full sm:border-0 sm:w-auto'>
							<NavLink 
								to={'/favorites'} 
								className="navlink">
									My Favorites
							</NavLink>     
							</li>
						</ul>
					</div>
				</div>
			</nav>
		</header>
	)
}
