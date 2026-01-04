import { useSelector } from 'react-redux';
import { ShoppingCart, Heart, Search, Menu } from 'lucide-react';
import {Link} from 'react-router-dom';

const NavBarPage = () => {
  const { cart } = useSelector((state) => state.courses);

  return (
    <nav className="bg-white border-b border-gray-200 py-4 px-6 flex items-center justify-between sticky top-0 z-50">
      {/* Brand Logo */}
      <Link to='/'>
      <div className="flex items-center gap-8">
        <h1 className="text-2xl font-bold text-indigo-600 tracking-tight cursor-pointer">
          UpSkillSite
        </h1>
        
        {/* Optional: Desktop Links */}
        {/* <div className="hidden md:flex gap-6 text-gray-600 font-medium">
          <a href="#" className="hover:text-indigo-600 transition">Courses</a>
          <a href="#" className="hover:text-indigo-600 transition">Mentors</a>
        </div> */}
      </div>
      </Link>

      {/* Search Bar (Centered) */}
      {/* <div className="hidden lg:flex flex-1 max-w-md mx-10 relative">
        <input 
          type="text" 
          placeholder="Search for courses..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
        />
        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
      </div> */}

      {/* Action Buttons */}
       
        <div className="flex items-center gap-2 md:gap-4">

        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition relative group">
        <Link to='/wishlist'>
          <Heart className="w-6 h-6 group-hover:text-red-500" />
         </Link>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          <span className="sr-only">Wishlist</span>
        </button>
       
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition relative group">
        <Link to='/cart'>   
          <ShoppingCart className="w-6 h-6 group-hover:text-indigo-600" />
          </Link>
          <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            {cart.length}
          </span>
          <span className="sr-only">Cart</span>
        </button>
        
        {/* <button className="hidden md:block bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
          Login
        </button> */}

        {/* Mobile Menu Icon */}
        <button className="md:hidden p-2">
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
      </div>
    </nav>
  );
};

export default NavBarPage;