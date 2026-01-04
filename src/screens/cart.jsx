import { useSelector  , useDispatch} from 'react-redux';
import { ShoppingCart, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/cartCard.jsx'
import  { resetAllCart } from '../store/courserSlice.js'
const CartPage = () => {
    const dispatch = useDispatch();
    const { cart } = useSelector((state) => state.courses);
    const navigate = useNavigate();

    // Logic: Sum of all prices in the cart array
    const subtotal = cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);

    if (cart.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
                <div className="bg-gray-100 p-8 rounded-full mb-6">
                    <ShoppingCart size={64} className="text-gray-300" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any courses yet.</p>
                <button 
                    onClick={() => navigate('/')} 
                    className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all"
                >
                    Browse Courses
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10 text-center sm:text-left">
                    <h1 className="text-4xl font-black text-gray-900">Shopping Cart</h1>
                    <p className="text-gray-500 mt-2">{cart.length} Premium courses selected</p>
                </header>

                <div className="grid lg:grid-cols-3 gap-12 items-start">
                    
                    {/* Left Side: Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <CartItem key={item.id} data={item} />
                        ))}
                    </div>

                    {/* Right Side: Order Summary */}
                    <div className="lg:sticky lg:top-28">
                        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <CreditCard className="text-indigo-600" /> Order Summary
                            </h2>
                            
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-600">
                                    <span>Original Price</span>
                                    <span>${subtotal}</span>
                                </div>
                                <div className="flex justify-between text-green-600 font-medium">
                                    <span>Discounts</span>
                                    <span>-$0.00</span>
                                </div>
                                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-900">Total:</span>
                                    <span className="text-3xl font-black text-indigo-600">${subtotal}</span>
                                </div>
                            </div>

                            <button
                                onClick={()=>{
                                    alert("Checkout Successful")
                                    dispatch(resetAllCart())
                                }}
                                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                            >
                                Checkout Now <ArrowRight size={20} />
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 text-xs font-semibold uppercase tracking-widest">
                                <ShieldCheck size={16} className="text-green-500" /> Secure Payment Guaranteed
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CartPage;