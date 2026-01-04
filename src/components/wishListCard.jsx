import React, { useState } from 'react';
import { Trash2, ShoppingCart, Star, Users, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { removeFromWishList  , addFromWishList } from '../store/courserSlice.js';
import { useNavigate } from 'react-router-dom';

const WishListCard = ({ data }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const fallbackImg = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop";
    const [imgSrc, setImgSrc] = useState(data.image);

    return (
        <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row gap-6 p-4">
                
                {/* Image Section */}
                <div className="relative w-full md:w-48 h-32 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    <img 
                        src={imgSrc || fallbackImg} 
                        onError={() => setImgSrc(fallbackImg)}
                        alt={data.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Content Section */}
                <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start gap-4">
                            <h3
                                onClick={() => navigate(`/productDetails/${data.id}`)}
                                className="font-bold text-gray-900 text-lg hover:text-indigo-600 cursor-pointer transition-colors line-clamp-1"
                            >
                                {data.title}
                            </h3>
                            <p className="font-bold text-xl text-gray-900">${data.price}</p>
                        </div>
                        
                        <p className="text-sm text-gray-500 mb-2">By {data.instructor}</p>
                        
                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 mb-3">
                            <div className="flex items-center gap-1">
                                <span className="text-amber-600 font-bold">{data.rating}</span>
                                <Star size={14} className="fill-amber-400 text-amber-400" />
                            </div>
                            <div className="flex items-center gap-1">
                                <Users size={14} />
                                <span>{data.studentsEnrolled.toLocaleString()} students</span>
                            </div>
                        </div>

                        <p className="text-sm text-gray-600 line-clamp-2 md:line-clamp-1 italic">
                            {data.description}
                        </p>
                    </div>

                    {/* Actions Area */}
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button 
                            // onClick={() => dispatch(addCart(data))}
                            onClick={() => dispatch(addFromWishList(data))}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all active:scale-95"
                        >
                            <ShoppingCart size={16} />
                            Add to Cart
                        </button>
                        
                        <button 
                            onClick={() => dispatch(removeFromWishList(data.id))}
                            className="flex items-center justify-center gap-2 text-red-500 hover:text-red-700 hover:bg-red-50 p-2 md:px-3 rounded-lg text-sm font-medium transition-colors"
                        >
                            <Trash2 size={18} />
                            <span className="hidden sm:inline">Remove</span>
                        </button>

                        {/* <button 
                            // onClick={() => navigate(`/course/${data.id}`)}
                            className="ml-auto text-gray-400 hover:text-indigo-600 p-2 transition-colors"
                        >
                            <ArrowRight size={20} />
                        </button> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WishListCard;