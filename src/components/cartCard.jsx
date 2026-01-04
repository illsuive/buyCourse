import React, { useState } from 'react';
import { Trash2, BookOpen, Star } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { removeFromCart } from '../store/courserSlice.js'

const CartItem = ({ data }) => {
    const dispatch = useDispatch();
    const fallbackImg = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop";
    const [imgSrc, setImgSrc] = useState(data.image);

    return (
        <div className="flex flex-col sm:flex-row items-center gap-6 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group">
            {/* Image Container */}
            <div className="relative w-full sm:w-40 h-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                <img 
                    src={imgSrc || fallbackImg} 
                    onError={() => setImgSrc(fallbackImg)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    alt={data.title} 
                />
            </div>

            {/* Course Info */}
            <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">{data.title}</h3>
                <p className="text-sm text-gray-500 mb-2 italic">By {data.instructor}</p>
                
                <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1 text-amber-600 font-bold">
                        <Star size={14} fill="currentColor" /> {data.rating}
                    </div>
                    <div className="flex items-center gap-1 text-gray-400">
                        <BookOpen size={14} /> 24 Lessons
                    </div>
                </div>
            </div>

            {/* Price & Delete */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4">
                <p className="text-xl font-extrabold text-indigo-600">${data.price}</p>
                <button 
                    onClick={() => dispatch(removeFromCart(data.id))}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove item"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default CartItem;