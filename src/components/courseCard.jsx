import {useState} from 'react';
import { Star, Users, ArrowRight, PlayCircle } from 'lucide-react';
import {useNavigate} from 'react-router-dom';

const CoursesCard = ({ data }) => {
    const fallbackImg = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop";
    const [Image , setImage] = useState(data.image);

    const navigate = useNavigate();

    const HandleViewMore = () => {
        navigate(`/productDetails/${data.id}`);
    }

  return (
    <div className="group max-w-sm bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      
      {/* Thumbnail Area */}
      <div className="relative">
        <img 
        onError={()=>{
            setImage(fallbackImg);
        }}
          src={Image} 
          alt={data.title} 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Conditional Badge */}
        {data.bestseller && (
          <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">
            Bestseller
          </span>
        )}
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <PlayCircle className="text-white w-12 h-12" />
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-indigo-600 transition-colors">
          {data.title || "Mastering React & Tailwind CSS"}
        </h3>
        
        <p className="text-sm text-gray-500 mb-1">{data.instructor}</p>

        {/* Rating Section */}
        <div className="flex items-center gap-1 mb-3">
          <span className="text-sm font-bold text-amber-600">{data.rating}</span>
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < Math.floor(data.rating) ? "currentColor" : "none"} />
            ))}
          </div>
          {/* <span className="text-xs text-gray-400">(1,240 reviews)</span> */}
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {data.description}
        </p>

        {/* Footer / Price Area */}
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">${data.price}</span>
            {/* <span className="text-sm text-gray-400 line-through ml-2">$89.99</span> */}
          </div>
          
          <button onClick={HandleViewMore} className="flex items-center gap-2 text-indigo-600 font-semibold text-sm hover:gap-3 transition-all">
            View More <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoursesCard;