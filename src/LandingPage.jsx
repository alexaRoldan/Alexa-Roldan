import React, { useState } from "react";
import NavBar from "./components/NavBar";

const LandingPage = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		message: ""
	});
	const [showSuccess, setShowSuccess] = useState(false);

	const handleInputChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setShowSuccess(true);
		setFormData({ name: "", email: "", phone: "", message: "" });
		setTimeout(() => setShowSuccess(false), 3000);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col">
			{/* Hero Section */}
			<header className="w-full relative overflow-hidden">
				<NavBar />
				<div className="container mx-auto px-6 py-20 md:py-32">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
						<div className="space-y-6 animate-fade-in">
							<h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
								Drive the Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Roldan</span>
							</h1>
							<p className="text-lg md:text-xl text-gray-300 max-w-xl leading-relaxed">
								Innovative. Reliable. Beautifully engineered. Discover our latest models and experience the next generation of driving tailored to performance and comfort.
							</p>
							<div className="flex gap-4 pt-4">
								<a 
									href="/listing" 
									className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold px-8 py-4 rounded-full shadow-2xl transition-all transform hover:scale-105"
								>
									View Inventory
								</a>
								<a 
									href="#about" 
									className="inline-block border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 px-8 py-4 rounded-full transition-all transform hover:scale-105 font-semibold"
								>
									Learn More
								</a>
							</div>
						</div>
						<div className="flex justify-center">
							<div className="w-full max-w-lg bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl p-6 shadow-2xl ring-2 ring-cyan-500/30 transform hover:scale-105 transition-transform">
								<img 
									src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80" 
									alt="Hero car" 
									className="w-full h-64 object-cover rounded-xl shadow-lg" 
								/>
								<div className="mt-6 text-center">
									<p className="text-gray-300 text-lg font-medium">Experience modern design and thrilling performance</p>
								</div>
							</div>
						</div>
					</div>
				</div>
				{/* Decorative gradient */}
				<div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
				<div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
			</header>

			{/* About Section */}
			<section id="about" className="py-20 bg-slate-800/50 relative">
				<div className="container mx-auto px-6">
					<div className="text-center mb-16">
						<h2 className="text-4xl md:text-5xl font-bold mb-4">
							Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Roldan</span>
						</h2>
						<p className="text-gray-400 text-lg max-w-2xl mx-auto">
							We're committed to delivering exceptional vehicles that combine cutting-edge technology with unmatched performance.
						</p>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						<div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl text-center ring-2 ring-cyan-500/20 hover:ring-cyan-500/50 transition-all transform hover:scale-105 shadow-xl">
							<div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
								</svg>
							</div>
							<h3 className="text-2xl font-bold mb-4 text-cyan-400">Cutting-edge Technology</h3>
							<p className="text-gray-300 leading-relaxed">
								Advanced powertrains and smart features to keep you safe and connected on every journey.
							</p>
						</div>
						<div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl text-center ring-2 ring-cyan-500/20 hover:ring-cyan-500/50 transition-all transform hover:scale-105 shadow-xl">
							<div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h3 className="text-2xl font-bold mb-4 text-cyan-400">Sustainable Performance</h3>
							<p className="text-gray-300 leading-relaxed">
								Eco-friendly options without sacrificing driving excitement or performance capabilities.
							</p>
						</div>
						<div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl text-center ring-2 ring-cyan-500/20 hover:ring-cyan-500/50 transition-all transform hover:scale-105 shadow-xl">
							<div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
								<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
								</svg>
							</div>
							<h3 className="text-2xl font-bold mb-4 text-cyan-400">Premium Support</h3>
							<p className="text-gray-300 leading-relaxed">
								White-glove service and nationwide support network ready to assist you 24/7.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className="py-16 bg-gradient-to-r from-cyan-600 to-blue-700">
				<div className="container mx-auto px-6">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
						<div>
							<h3 className="text-4xl md:text-5xl font-bold mb-2">500+</h3>
							<p className="text-cyan-100">Cars Sold</p>
						</div>
						<div>
							<h3 className="text-4xl md:text-5xl font-bold mb-2">98%</h3>
							<p className="text-cyan-100">Customer Satisfaction</p>
						</div>
						<div>
							<h3 className="text-4xl md:text-5xl font-bold mb-2">50+</h3>
							<p className="text-cyan-100">Models Available</p>
						</div>
						<div>
							<h3 className="text-4xl md:text-5xl font-bold mb-2">24/7</h3>
							<p className="text-cyan-100">Support Available</p>
						</div>
					</div>
				</div>
			</section>

			{/* Contact Section */}
			<section id="contact" className="py-20 bg-slate-900 relative">
				<div className="container mx-auto px-6">
					<div className="text-center mb-12">
						<h2 className="text-4xl md:text-5xl font-bold mb-4">
							Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Touch</span>
						</h2>
						<p className="text-gray-400 text-lg">Have questions? We'd love to hear from you.</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
						{/* Contact Info */}
						<div className="space-y-8">
							<div className="flex items-start space-x-4">
								<div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
									<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
									</svg>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2">Email</h3>
									<p className="text-gray-400">info@roldan.com</p>
									<p className="text-gray-400">support@roldan.com</p>
								</div>
							</div>
							
							<div className="flex items-start space-x-4">
								<div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
									<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
									</svg>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2">Phone</h3>
									<p className="text-gray-400">(123) 456-7890</p>
									<p className="text-gray-400">Mon-Fri: 9AM - 6PM</p>
								</div>
							</div>
							
							<div className="flex items-start space-x-4">
								<div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
									<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
									</svg>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2">Location</h3>
									<p className="text-gray-400">123 Auto Drive</p>
									<p className="text-gray-400">Metro Manila, Philippines</p>
								</div>
							</div>
						</div>

						{/* Contact Form */}
						<div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl ring-2 ring-cyan-500/20 shadow-2xl">
							<form onSubmit={handleSubmit} className="space-y-6">
								<div>
									<label className="block text-sm font-medium mb-2 text-gray-300">Name</label>
									<input
										type="text"
										name="name"
										value={formData.name}
										onChange={handleInputChange}
										required
										className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
										placeholder="Your name"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
									<input
										type="email"
										name="email"
										value={formData.email}
										onChange={handleInputChange}
										required
										className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
										placeholder="your@email.com"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium mb-2 text-gray-300">Phone</label>
									<input
										type="tel"
										name="phone"
										value={formData.phone}
										onChange={handleInputChange}
										className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
										placeholder="(123) 456-7890"
									/>
								</div>
								<div>
									<label className="block text-sm font-medium mb-2 text-gray-300">Message</label>
									<textarea
										name="message"
										value={formData.message}
										onChange={handleInputChange}
										required
										rows="4"
										className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white resize-none"
										placeholder="Tell us how we can help..."
									></textarea>
								</div>
								<button
									type="submit"
									className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg"
								>
									Send Message
								</button>
							</form>
							
							{showSuccess && (
								<div className="mt-4 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center animate-fade-in">
									✓ Message sent successfully! We'll get back to you soon.
								</div>
							)}
						</div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="bg-slate-950 py-8 text-center border-t border-slate-800">
				<div className="container mx-auto px-6">
					<p className="text-gray-400 mb-2">
						&copy; {new Date().getFullYear()} Roldan. All rights reserved.
					</p>
					<div className="flex justify-center space-x-6 mt-4">
						<a href="#" className="text-gray-400 hover:text-cyan-400 transition">Privacy Policy</a>
						<a href="#" className="text-gray-400 hover:text-cyan-400 transition">Terms of Service</a>
						<a href="#contact" className="text-gray-400 hover:text-cyan-400 transition">Contact</a>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default LandingPage;
