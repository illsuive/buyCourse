import React from 'react';
import { Home, Search, ArrowLeft, Ghost } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center">
        {/* Animated Icon Section */}
        <div className="relative flex justify-center mb-8">
          <div className="absolute animate-ping inline-flex h-20 w-20 rounded-full bg-indigo-100 opacity-75"></div>
          <div className="relative bg-white p-4 rounded-full shadow-lg border border-indigo-50">
            <Ghost size={64} className="text-indigo-600 animate-bounce" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-9xl font-extrabold text-gray-200 tracking-widest">
          404
        </h1>
        <div className="bg-indigo-600 text-white px-4 py-1 text-sm rounded rotate-12 absolute transform -translate-y-20 translate-x-32 hidden md:block">
          Page Not Found
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mt-4">
          Lost in the Cloud?
        </h2>
        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          We can't seem to find the page you're looking for. It might have been moved, renamed, or perhaps it never existed.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all w-full sm:w-auto"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
          
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all w-full sm:w-auto"
          >
            <Home size={18} />
            Back to Home
          </button>
        </div>

        {/* Helpful Links */}
        {/* <div className="mt-12 pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-400 mb-4 font-medium uppercase tracking-wider">Try searching our courses</p>
          <div className="relative max-w-xs mx-auto">
            <input 
              type="text" 
              placeholder="Search for 'React'..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default NotFoundPage;