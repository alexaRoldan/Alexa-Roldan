import React from "react";
import PrimaryButton from "./PrimaryButton";

const Cards = ({ name, image, price, range, description, stock, category, onOrderClick, onViewClick }) => {
	return (
		<div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl w-full p-6 flex flex-col items-center transform transition-all hover:-translate-y-2 hover:shadow-cyan-500/20 ring-2 ring-slate-700 hover:ring-cyan-500/50">
			<div className="w-full h-48 overflow-hidden rounded-xl mb-4">
				<img 
					src={image} 
					alt={name} 
					className="w-full h-full object-cover transform transition-transform hover:scale-110" 
					onError={(e) => {
						e.target.src = "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80";
					}}
				/>
			</div>
			<h2 className="text-2xl font-bold mb-3 text-white text-center">{name}</h2>
			<div className="flex items-center gap-3 mb-3 w-full">
				<span className="text-cyan-400 font-bold text-xl">{price}</span>
				<span className="ml-auto text-sm px-3 py-1 bg-slate-700 rounded-full text-gray-300 font-medium">
					Stock: {stock}
				</span>
			</div>
			<p className="mb-2 text-sm text-gray-400">
				Power: <span className="font-semibold text-cyan-400">{range}</span>
			</p>
			<p className="text-center text-gray-300 mb-6 flex-grow">{description}</p>
			<div className="flex gap-3 w-full mt-auto">
				<button 
					onClick={onViewClick}
					className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold px-4 py-3 rounded-lg transition transform hover:scale-105"
				>
					View Details
				</button>
				<button 
					onClick={onOrderClick}
					className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold px-4 py-3 rounded-lg transition transform hover:scale-105 shadow-lg"
				>
					Order Now
				</button>
			</div>
		</div>
	);
};

export default Cards;
