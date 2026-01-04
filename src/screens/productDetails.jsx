import { useParams, useNavigate } from "react-router-dom";
import FetchCourseData from '../hooks.js';
import { 
  Star, CheckCircle2, Globe, Calendar, 
  Users, ChevronLeft, ShoppingCart, PlayCircle 
} from 'lucide-react';
import { HandleWishList , handleCart } from '../store/courserSlice.js'
import { useDispatch , useSelector } from "react-redux";
import {useState , useEffect } from "react";

const ProductDetails = () => {
    const dispatch = useDispatch();
    const courses = FetchCourseData();
    const { courseId } = useParams();
    const navigate = useNavigate();
    const data = courses.find((item) => item.id == courseId);
    const fallbackImg = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop";
    const [imgSrc, setImgSrc] = useState("");   
 
    useEffect(() => {
        if (data?.image) {
            setImgSrc(data.image);
        }
    }, [data]);

    const { wishList } = useSelector((state) => state.courses);
    const isInWishlist = wishList.some((item) => item.id === data?.id);
    // console.log(wishList);

    const { cart } = useSelector((state) => state.courses);
    const isCartAvaible = cart.some((item) => item.id === data?.id);
    if (!data) {
        return (
            <div className="h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold text-gray-800">Course Not Found</h1>
                <button 
                    onClick={() => navigate('/')}
                    className="mt-4 text-indigo-600 flex items-center gap-2"
                >
                    <ChevronLeft size={20} /> Back to Courses
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Header / Hero Section */}
            <div className="bg-gray-900 text-white py-12 px-6">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 text-indigo-400 font-bold mb-4 uppercase text-xs tracking-widest">
                            {data.category} {data.bestseller && <span className="bg-yellow-500 text-black px-2 py-0.5 rounded text-[10px]">Bestseller</span>}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-4">{data.title}</h1>
                        <p className="text-lg text-gray-300 mb-6">{data.description}</p>
                        
                        <div className="flex flex-wrap gap-6 text-sm">
                            <div className="flex items-center gap-1 text-yellow-400">
                                <span className="font-bold">{data.rating}</span>
                                <Star size={16} fill="currentColor" />
                                <span className="text-gray-400">(1,240 ratings)</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Users size={16} /> <span>{data.studentsEnrolled.toLocaleString()} students</span>
                            </div>
                            <div className="flex items-center gap-1 italic">
                                Created by <span className="text-indigo-400 underline">{data.instructor}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-12">
                {/* Left Column: Course Details */}
                <div className="lg:col-span-2 space-y-10">
                    
                    {/* What you will learn - LOOPED */}
                    <section className="border border-gray-200 rounded-xl p-6 bg-gray-50">
                        <h2 className="text-2xl font-bold mb-6">What you'll learn</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {data.whatYouWillLearn.map((item, index) => (
                                <div key={index} className="flex gap-3">
                                    <CheckCircle2 className="text-green-600 shrink-0" size={20} />
                                    <span className="text-gray-700 text-sm">{item}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Prerequisites - LOOPED */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Prerequisites</h2>
                        <ul className="list-disc ml-5 space-y-2 text-gray-700">
                            {data.prerequisites.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    {/* Reviews - LOOPED */}
                    <section>
                        <h2 className="text-2xl font-bold mb-6">Student Feedback</h2>
                        <div className="space-y-6">
                            {data.reviews.map((rev, index) => (
                                <div key={index} className="border-t border-gray-100 pt-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-700">
                                            {rev.user.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900">{rev.user}</div>
                                            <div className="flex text-yellow-500 gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} fill={i < rev.rating ? "currentColor" : "none"} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">{rev.comment}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column: Floating Sidebar */}
                <div className="lg:relative">
                    <div className="lg:sticky lg:top-24 border border-gray-200 rounded-xl overflow-hidden shadow-lg bg-white">
                        <div className="relative group cursor-pointer">
                            <img src={imgSrc || fallbackImg} 
                            onError={()=>setImgSrc(fallbackImg)}
                            
                            alt="Preview" className="w-full h-44 object-cover" />
                            
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <PlayCircle className="text-white w-12 h-12" />
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <div className="text-3xl font-bold text-gray-900 mb-4">${data.price}</div>
                            <div className="space-y-3">
                                <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
                                // onClick={() => dispatch(addCart(data))}
                                onClick={() => dispatch(handleCart(data))}
                                >
                                    {isCartAvaible ? 'Remove from Cart' : 'Add to Cart'}
                                </button>
                                <button onClick={()=>{dispatch(HandleWishList(data))}} className="w-full border border-gray-900 py-3 rounded-lg font-bold hover:bg-gray-50 transition">
                                    {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                </button>
                            </div>
                            <p className="text-center text-xs text-gray-500 mt-4">30-Day Money-Back Guarantee</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;