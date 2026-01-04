import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { HeartOff, ArrowLeft, ShoppingBag } from 'lucide-react';
import WishListCard from '../components/wishListCard.jsx';

const WishListPage = () => {
    const { wishList } = useSelector((state) => state.courses || { wishList: [] });
    const navigate = useNavigate();

    // Empty State UI
    if (wishList.length === 0) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
                <div className="bg-gray-100 p-6 rounded-full mb-6">
                    <HeartOff size={48} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
                <p className="text-gray-500 max-w-sm mb-8">
                    Explore our courses and save your favorites to watch them later. Your career growth is waiting!
                </p>
                <button 
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
                >
                    <ShoppingBag size={20} />
                    Explore Courses
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-20">
            {/* Header Section */}
            <div className="bg-white border-b border-gray-200 py-10 px-6 mb-8">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <button 
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-1 text-sm text-indigo-600 font-semibold mb-2 hover:text-indigo-800 transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Back
                        </button>
                        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
                            My Wishlist
                            <span className="bg-indigo-100 text-indigo-600 text-sm px-3 py-1 rounded-full">
                                {wishList.length} {wishList.length === 1 ? 'Course' : 'Courses'}
                            </span>
                        </h1>
                    </div>
                    <p className="text-gray-500 text-sm md:text-right max-w-xs">
                        These courses are saved for you. You can move them to your cart whenever you're ready.
                    </p>
                </div>
            </div>

            {/* List Section */}
            <div className="max-w-5xl mx-auto px-6">
                <div className="grid grid-cols-1 gap-6">
                    {wishList.map((item) => (
                        <WishListCard data={item} key={item.id} />
                    ))}
                </div>
                
                {/* Footer Insight */}
                <div className="mt-12 p-8 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-center">
                    <p className="text-gray-400 text-sm mb-4">Finding more of what you love?</p>
                    <button 
                        onClick={() => navigate('/')}
                        className="text-indigo-600 font-bold hover:underline underline-offset-4"
                    >
                        Continue Browsing
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WishListPage;