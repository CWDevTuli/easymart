import React from 'react';
import { Link } from 'react-router'; // Standard import for web
import UserProducts from '../../../Hooks/UserProducts';
// Optional: Import icons if you use a library like react-icons or lucide-react
// import { ShoppingCart } from 'lucide-react'; 

const HomeProducts = () => {
    const { products, isloading } = UserProducts();

    // 1. Loading State: Display Skeletons while fetching
    if (isloading) {
        return (
            <div className='container mx-auto px-4 py-10'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="flex flex-col gap-4 w-full">
                            <div className="skeleton h-64 w-full rounded-xl"></div>
                            <div className="skeleton h-4 w-28"></div>
                            <div className="skeleton h-4 w-full"></div>
                            <div className="skeleton h-4 w-full"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <section className='py-12 bg-base-100'>
            <div className='container mx-auto px-4'>
                {/* Header Section */}
                <div className="text-center mb-10">
                    <h2 className='text-sm font-bold text-primary tracking-widest uppercase mb-2'>Shop Now</h2>
                    <h1 className='text-4xl font-extrabold text-base-content'>Featured Products</h1>
                    <p className="text-base-content/60 mt-2 max-w-2xl mx-auto">
                        Explore our latest collection of premium items designed for comfort and style.
                    </p>
                </div>

                {/* Product Grid - Responsive Breakpoints */}
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {products.slice(0, 20).map((product) => (
                        <div 
                            key={product.id} // Use ID, not index
                            className="card bg-base-100 shadow-md hover:shadow-2xl transition-all duration-300 group border border-base-200"
                        >
                            {/* Image Container with Zoom Effect */}
                            <figure className="relative h-64 w-full overflow-hidden bg-gray-100">
                                <img
                                    src={product.images[0]}
                                    alt={product.title}
                                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    // Fallback in case image fails (optional)
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/300?text=No+Image'; }}
                                />
                                {/* Category Badge */}
                                <div className="absolute top-3 right-3 badge badge-secondary badge-md font-semibold shadow-sm">
                                    {product.category?.name || 'Item'}
                                </div>
                            </figure>

                            <div className="card-body p-5">
                                {/* Title */}
                                <h2 className="card-title text-lg font-bold text-base-content truncate" title={product.title}>
                                    {product.title}
                                </h2>
                                
                                {/* Description (Truncated cleanly with CSS) */}
                                <p className="text-sm text-base-content/70 line-clamp-2 h-10">
                                    {product.description}
                                </p>

                                {/* Price and Action */}
                                <div className="card-actions justify-between items-center mt-4 pt-4 border-t border-base-200">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-base-content/50">Price</span>
                                        <span className="text-xl font-bold text-primary">
                                            ${product.price.toFixed(2)}
                                        </span>
                                    </div>
                                    <button className="btn btn-primary btn-sm shadow-md hover:btn-accent transition-colors">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Show All Button */}
                <div className="flex justify-center mt-12">
                    <Link to='/Shop' className="btn btn-outline btn-primary btn-wide rounded-full hover:scale-105 transition-transform">
                        Browse All Products
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HomeProducts;