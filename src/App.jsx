import { useState } from 'react';
import './App.css'
import { Header, Footer } from './components'
import AllRoutes from "./routes/AllRoutes";

export const App = () => { 


		return (
			<div className="App dark:bg-gray-800">
				<Header />
				<main id="main" className="container pt-8 min-h-[90vh]">
					<AllRoutes />
				</main>
				<Footer />
			</div>
		)
	
}

export default App
