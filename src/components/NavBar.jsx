import React from "react";
import { useLocation } from "react-router-dom";

const NavBar = () => {
	const location = useLocation();
	const isHome = location.pathname === "/";

	const handleScroll = (e, targetId) => {
		e.preventDefault();
		if (!isHome) {
			window.location.href = `/#${targetId}`;
		} else {
			const element = document.getElementById(targetId);
			if (element) {
				element.scrollIntoView({ behavior: "smooth" });
			}
		}
	};

	return (
		<nav className="flex justify-between items-center px-8 py-6 bg-transparent w-full relative z-10">
			<a href="/" className="text-3xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition">
				Roldan
			</a>
			<ul className="flex gap-8 text-lg">
				<li>
					<a 
						href="/" 
						className="hover:text-cyan-400 transition font-medium"
					>
						Home
					</a>
				</li>
				<li>
					<a 
						href="/listing" 
						className="hover:text-cyan-400 transition font-medium"
					>
						Listing
					</a>
				</li>
				<li>
					<a 
						href="#about" 
						onClick={(e) => handleScroll(e, "about")}
						className="hover:text-cyan-400 transition font-medium"
					>
						About
					</a>
				</li>
				<li>
					<a 
						href="#contact" 
						onClick={(e) => handleScroll(e, "contact")}
						className="hover:text-cyan-400 transition font-medium"
					>
						Contact
					</a>
				</li>
			</ul>
		</nav>
	);
};

export default NavBar;
