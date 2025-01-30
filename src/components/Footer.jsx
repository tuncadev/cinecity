import React from 'react'

export const Footer = () => {
	return (
		<footer className='w-full bg-gray-900  text-gray-100 text-sm border-t-1 border-t-gray-400'>
			<div className="container flex justify-between items-center flex-col sm:flex-row">
				<div className="text-sm">
				<i className="fa-solid fa-copyright mr-2  text-amber-300"></i> 2024 - Ozgur Murat Tunca 
				</div>
				<div className="text-sm">
				<a href='mailto:tunca.development@gmail.com' className='group hover:text-amber-300' ><i className="fa-solid fa-paper-plane mr-2 text-amber-300 group-hover:text-gray-100"></i> tunca.development@gmail.com</a>
				</div>
				<div className="text-lg">
				<a href="https://www.instagram.com/strangedenial/" className='text-amber-300 group' target="_blank"><i className="fa-brands fa-instagram text-amber-300 group-hover:text-gray-100"></i></a>
				</div>
			</div>
		</footer>
	)
}
