import React, { useState } from "react";

const Form = ({ car, onSubmit, onCancel }) => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [quantity, setQuantity] = useState(1);

	if (!car) return null;

	const handleSubmit = (e) => {
		e.preventDefault();
		onSubmit({ carId: car.id, name, email, quantity });
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm">
			<div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-8 w-full max-w-md ring-2 ring-cyan-500/50 shadow-2xl animate-fade-in">
				<h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
					Order {car.name}
				</h3>
				<form onSubmit={handleSubmit} className="space-y-5">
					<div>
						<label className="block mb-2">
							<span className="text-sm text-gray-300 font-medium">Your Name</span>
							<input 
								value={name} 
								onChange={e => setName(e.target.value)} 
								className="w-full mt-1 px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500" 
								placeholder="Enter your name"
								required 
							/>
						</label>
					</div>
					<div>
						<label className="block mb-2">
							<span className="text-sm text-gray-300 font-medium">Email Address</span>
							<input 
								type="email" 
								value={email} 
								onChange={e => setEmail(e.target.value)} 
								className="w-full mt-1 px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500" 
								placeholder="your@email.com"
								required 
							/>
						</label>
					</div>
					<div>
						<label className="block mb-2">
							<span className="text-sm text-gray-300 font-medium">Quantity</span>
							<input 
								type="number" 
								value={quantity} 
								min={1} 
								max={car.stock}
								onChange={e => setQuantity(Number(e.target.value))} 
								className="w-full mt-1 px-4 py-3 rounded-lg bg-slate-900 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500" 
							/>
						</label>
						<p className="text-xs text-gray-400 mt-1">Available stock: {car.stock}</p>
					</div>
					<div className="pt-4">
						<div className="bg-slate-900/50 rounded-lg p-4 mb-4">
							<div className="flex justify-between text-sm mb-2">
								<span className="text-gray-400">Price per unit:</span>
								<span className="text-white font-semibold">{car.price}</span>
							</div>
							<div className="flex justify-between text-sm mb-2">
								<span className="text-gray-400">Quantity:</span>
								<span className="text-white font-semibold">{quantity}</span>
							</div>
							<div className="border-t border-slate-700 pt-2 mt-2">
								<div className="flex justify-between">
									<span className="text-gray-300 font-medium">Total:</span>
									<span className="text-cyan-400 font-bold text-lg">
										${(parseFloat(car.price.replace(/[$,]/g, '')) * quantity).toLocaleString()}
									</span>
								</div>
							</div>
						</div>
					</div>
					<div className="flex gap-3 justify-end pt-2">
						<button 
							type="button" 
							onClick={onCancel} 
							className="px-6 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold transition transform hover:scale-105"
						>
							Cancel
						</button>
						<button 
							type="submit" 
							className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold transition transform hover:scale-105 shadow-lg"
						>
							Submit Order
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Form;
