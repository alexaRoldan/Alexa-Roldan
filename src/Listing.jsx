import React, { useState } from "react";
import Cards from "./components/Cards";
import NavBar from "./components/NavBar";
import Form from "./Form";

const cars = [
	// Entry-Level Sports Cars
	{
		id: 1,
		name: "Mazda MX-5 Miata",
		image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
		price: "$29,000",
		range: "181 hp",
		description: "Compact roadster known for its fun-to-drive nature and reliability.",
		stock: 5,
		category: "Entry-Level"
	},
	{
		id: 2,
		name: "Toyota GR86",
		image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
		price: "$30,000",
		range: "228 hp",
		description: "Lightweight sports coupe offering agile handling and an affordable price tag.",
		stock: 4,
		category: "Entry-Level"
	},
	{
		id: 3,
		name: "Subaru BRZ",
		image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80",
		price: "$30,000",
		range: "228 hp",
		description: "Twin to the GR86, delivering pure driving pleasure with balanced handling.",
		stock: 3,
		category: "Entry-Level"
	},
	{
		id: 4,
		name: "Ford Mustang EcoBoost",
		image: "https://images.unsplash.com/photo-1584345604476-8ec5f5d3e0c0?w=800&q=80",
		price: "$32,000",
		range: "310 hp",
		description: "Iconic American muscle car with turbocharged efficiency.",
		stock: 5,
		category: "Entry-Level"
	},
	{
		id: 5,
		name: "Chevrolet Camaro LT",
		image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
		price: "$32,000",
		range: "275 hp",
		description: "Classic American muscle with modern technology and aggressive styling.",
		stock: 4,
		category: "Entry-Level"
	},
	
	// Mid-Range Sports Cars
	{
		id: 6,
		name: "Nissan Z",
		image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80",
		price: "$43,000",
		range: "400 hp",
		description: "The latest Z car, celebrating Nissan's iconic sports car heritage.",
		stock: 3,
		category: "Mid-Range"
	},
	{
		id: 7,
		name: "Toyota Supra",
		image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
		price: "$45,000",
		range: "382 hp",
		description: "Legendary nameplate returns with BMW-tuned performance and style.",
		stock: 3,
		category: "Mid-Range"
	},
	{
		id: 8,
		name: "BMW Z4",
		image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
		price: "$50,000",
		range: "382 hp",
		description: "Luxury roadster combining open-air thrills with German engineering.",
		stock: 2,
		category: "Mid-Range"
	},
	{
		id: 9,
		name: "Chevrolet Corvette Stingray",
		image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
		price: "$67,000",
		range: "495 hp",
		description: "Mid-engine American supercar offering incredible performance per dollar.",
		stock: 2,
		category: "Mid-Range"
	},
	{
		id: 10,
		name: "Porsche 718 Cayman",
		image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
		price: "$68,000",
		range: "300 hp",
		description: "Mid-engine precision with Porsche's legendary handling dynamics.",
		stock: 2,
		category: "Mid-Range"
	},
	
	// High-Performance / Luxury Sports Cars
	{
		id: 11,
		name: "Jaguar F-Type",
		image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&q=80",
		price: "$75,000",
		range: "444 hp",
		description: "British sports car with stunning design and supercharged power.",
		stock: 2,
		category: "Luxury"
	},
	{
		id: 12,
		name: "BMW M4",
		image: "https://images.unsplash.com/photo-1617531653520-bd466ee81179?w=800&q=80",
		price: "$78,000",
		range: "503 hp",
		description: "High-performance coupe with precision handling and luxurious features.",
		stock: 3,
		category: "Luxury"
	},
	{
		id: 13,
		name: "Porsche 911 Carrera",
		image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&q=80",
		price: "$115,000",
		range: "379 hp",
		description: "The iconic rear-engine sports car that defines the segment.",
		stock: 2,
		category: "Luxury"
	},
	{
		id: 14,
		name: "Mercedes-AMG GT",
		image: "https://images.unsplash.com/photo-1618843479619-f3d0d3f5e3e6?w=800&q=80",
		price: "$135,000",
		range: "523 hp",
		description: "A luxury grand tourer that merges style, comfort, and raw power.",
		stock: 1,
		category: "Luxury"
	},
	{
		id: 15,
		name: "Audi R8",
		image: "https://images.unsplash.com/photo-1610768764270-790fbec18178?w=800&q=80",
		price: "$160,000",
		range: "562 hp",
		description: "Mid-engine supercar combining everyday comfort with thrilling performance.",
		stock: 2,
		category: "Luxury"
	},
	
	// Supercars
	{
		id: 16,
		name: "Aston Martin Vantage",
		image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80",
		price: "$140,000",
		range: "503 hp",
		description: "British elegance meets raw V8 power in this stunning GT.",
		stock: 1,
		category: "Supercar"
	},
	{
		id: 17,
		name: "Lamborghini Huracán",
		image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
		price: "$210,000",
		range: "631 hp",
		description: "Italian supercar with naturally aspirated V10 and dramatic styling.",
		stock: 1,
		category: "Supercar"
	},
	{
		id: 18,
		name: "Ferrari F8 Tributo",
		image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80",
		price: "$275,000",
		range: "710 hp",
		description: "Mid-engine masterpiece from Maranello with screaming V8 power.",
		stock: 1,
		category: "Supercar"
	},
	{
		id: 19,
		name: "McLaren 720S",
		image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
		price: "$300,000",
		range: "710 hp",
		description: "British engineering excellence with carbon fiber construction.",
		stock: 1,
		category: "Supercar"
	},
	
	// Hypercars
	{
		id: 20,
		name: "Pagani Huayra",
		image: "https://images.unsplash.com/photo-1566023888365-f4e8f5e4e10f?w=800&q=80",
		price: "$2,600,000",
		range: "730 hp",
		description: "Italian art on wheels with bespoke craftsmanship and AMG power.",
		stock: 1,
		category: "Hypercar"
	},
	{
		id: 21,
		name: "Bugatti Chiron",
		image: "https://images.unsplash.com/photo-1566023888365-f4e8f5e4e10f?w=800&q=80",
		price: "$3,000,000",
		range: "1,500 hp",
		description: "The ultimate hypercar with quad-turbo W16 engine and 261 mph top speed.",
		stock: 1,
		category: "Hypercar"
	},
	{
		id: 22,
		name: "Koenigsegg Jesko",
		image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80",
		price: "$3,000,000",
		range: "1,600 hp",
		description: "Swedish engineering marvel designed to break speed records.",
		stock: 1,
		category: "Hypercar"
	}
];

const Listing = () => {
	const [search, setSearch] = useState("");
	const [orderCar, setOrderCar] = useState(null);
	const [viewCar, setViewCar] = useState(null);
	const [showSuccessModal, setShowSuccessModal] = useState(false);

	const filteredCars = cars.filter(car =>
		car.name.toLowerCase().includes(search.toLowerCase()) ||
		car.description.toLowerCase().includes(search.toLowerCase()) ||
		car.range.toLowerCase().includes(search.toLowerCase())
	);

	const carsPerPage = 6;
	const [currentPage, setCurrentPage] = useState(1);
	const totalPages = Math.ceil(filteredCars.length / carsPerPage);
	const paginatedCars = filteredCars.slice(
		(currentPage - 1) * carsPerPage,
		currentPage * carsPerPage
	);

	const handlePageChange = (page) => {
		setCurrentPage(page);
	};

	React.useEffect(() => {
		setCurrentPage(1);
	}, [search]);

	const handleOrder = (car) => {
		setOrderCar(car);
	};

	const handleViewDetails = (car) => {
		setViewCar(car);
	};

	const handleOrderSubmit = () => {
		setOrderCar(null);
		setShowSuccessModal(true);
	
		setTimeout(() => {
			setShowSuccessModal(false);
		}, 2000);
	};

	const handleOrderCancel = () => {
		setOrderCar(null);
	};

	const handleCloseDetails = () => {
		setViewCar(null);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col">
			<NavBar />
			<div className="py-16 px-6 flex-1 container mx-auto">
				<div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
					<h1 className="text-3xl md:text-4xl font-bold">
						Available <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Cars</span>
					</h1>
					<div className="flex items-center gap-3 w-full md:w-auto">
						<input
							type="text"
							placeholder="Search cars..."
							value={search}
							onChange={e => setSearch(e.target.value)}
							className="w-full md:w-72 px-4 py-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
						/>
						<select value={"newest"} className="px-3 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
							<option value="newest">Newest</option>
							<option value="price-low">Price: Low to High</option>
							<option value="price-high">Price: High to Low</option>
						</select>
					</div>
				</div>
				{showSuccessModal && (
					<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
						<div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl px-10 py-8 text-2xl font-bold text-green-400 ring-2 ring-green-500/50 animate-fade-in">
							✓ Order Complete!
						</div>
					</div>
				)}
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
					{paginatedCars.length > 0 ? (
						paginatedCars.map(car => (
							<Cards
								key={car.id}
								name={car.name}
								image={car.image}
								price={car.price}
								range={car.range}
								description={car.description}
								stock={car.stock}
								category={car.category}
								onOrderClick={() => handleOrder(car)}
								onViewClick={() => handleViewDetails(car)}
							/>
						))
					) : (
						<p className="text-gray-400 text-lg">No cars found.</p>
					)}
				</div>
				{totalPages > 1 && (
					<div className="flex justify-center mt-10 gap-2">
						{Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
							<button
								key={page}
								onClick={() => handlePageChange(page)}
								className={`px-4 py-2 rounded-full font-bold border transition transform hover:scale-105 ${
									page === currentPage
										? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-cyan-500"
										: "bg-slate-800 text-white border-slate-700 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:border-cyan-500"
								}`}
							>
								{page}
							</button>
						))}
					</div>
				)}
			</div>
			{orderCar && (
				<Form car={orderCar} onSubmit={handleOrderSubmit} onCancel={handleOrderCancel} />
			)}
			
			{viewCar && (
				<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/70 backdrop-blur-sm p-4">
					<div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto ring-2 ring-cyan-500/50 shadow-2xl animate-fade-in">
						<div className="relative">
							{/* Close Button */}
							<button 
								onClick={handleCloseDetails}
								className="absolute top-4 right-4 z-10 w-10 h-10 bg-slate-900/80 hover:bg-red-500 rounded-full flex items-center justify-center transition"
							>
								<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
								</svg>
							</button>
							
							{/* Car Image */}
							<div className="w-full h-80 overflow-hidden rounded-t-2xl">
								<img 
									src={viewCar.image} 
									alt={viewCar.name} 
									className="w-full h-full object-cover"
									onError={(e) => {
										e.target.src = "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80";
									}}
								/>
							</div>
							
							{/* Car Details */}
							<div className="p-8">
								<div className="flex items-start justify-between mb-6">
									<div>
										<h2 className="text-4xl font-bold text-white mb-2">{viewCar.name}</h2>
										<span className="inline-block px-4 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-semibold">
											{viewCar.category}
										</span>
									</div>
									<div className="text-right">
										<p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
											{viewCar.price}
										</p>
										<p className="text-gray-400 text-sm mt-1">Starting Price</p>
									</div>
								</div>
								
								{/* Specs Grid */}
								<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
									<div className="bg-slate-900/50 p-4 rounded-xl text-center">
										<div className="text-cyan-400 font-bold text-2xl mb-1">{viewCar.range}</div>
										<div className="text-gray-400 text-sm">Power</div>
									</div>
									<div className="bg-slate-900/50 p-4 rounded-xl text-center">
										<div className="text-cyan-400 font-bold text-2xl mb-1">{viewCar.stock}</div>
										<div className="text-gray-400 text-sm">In Stock</div>
									</div>
									<div className="bg-slate-900/50 p-4 rounded-xl text-center">
										<div className="text-cyan-400 font-bold text-2xl mb-1">RWD</div>
										<div className="text-gray-400 text-sm">Drivetrain</div>
									</div>
									<div className="bg-slate-900/50 p-4 rounded-xl text-center">
										<div className="text-cyan-400 font-bold text-2xl mb-1">Auto</div>
										<div className="text-gray-400 text-sm">Transmission</div>
									</div>
								</div>
								
								{/* Description */}
								<div className="mb-8">
									<h3 className="text-2xl font-bold text-white mb-4">About This Car</h3>
									<p className="text-gray-300 leading-relaxed text-lg">{viewCar.description}</p>
								</div>
								
								{/* Features */}
								<div className="mb-8">
									<h3 className="text-2xl font-bold text-white mb-4">Key Features</h3>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
										<div className="flex items-center space-x-3">
											<svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
												<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
											</svg>
											<span className="text-gray-300">Premium Sound System</span>
										</div>
										<div className="flex items-center space-x-3">
											<svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
												<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
											</svg>
											<span className="text-gray-300">Advanced Safety Features</span>
										</div>
										<div className="flex items-center space-x-3">
											<svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
												<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
											</svg>
											<span className="text-gray-300">Leather Interior</span>
										</div>
										<div className="flex items-center space-x-3">
											<svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
												<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
											</svg>
											<span className="text-gray-300">Navigation System</span>
										</div>
										<div className="flex items-center space-x-3">
											<svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
												<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
											</svg>
											<span className="text-gray-300">Climate Control</span>
										</div>
										<div className="flex items-center space-x-3">
											<svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
												<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
											</svg>
											<span className="text-gray-300">Parking Sensors</span>
										</div>
									</div>
								</div>
								
								{/* Action Buttons */}
								<div className="flex gap-4">
									<button 
										onClick={() => {
											handleCloseDetails();
											handleOrder(viewCar);
										}}
										className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-lg transition transform hover:scale-105 shadow-lg"
									>
										Order Now
									</button>
									<button 
										onClick={handleCloseDetails}
										className="px-8 bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 rounded-lg transition"
									>
										Close
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default Listing;
