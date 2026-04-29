import React from 'react';
import { Link } from 'react-router';
const PokemonCard = ({ details, ids }) =>
{
    // Logging for debugging as you requested
    console.log(details, ids);

    return (
        <div className="group relative bg-white border-2 border-gray-900 rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 cursor-pointer overflow-hidden">

            {/* Decorative background element */}
            <div className="absolute -right-4 -bottom-4 text-gray-100 text-8xl font-black italic opacity-20 group-hover:text-red-100 transition-colors">
                P
            </div>

            <Link to={'/pokinfo/' + ids}>  <div className="relative z-10 flex flex-col items-center">
                {/* Small indicator dot */}
                <div className="w-3 h-3 bg-red-500 rounded-full mb-4 self-start border border-gray-900 shadow-sm"></div>

                {/* The Name */}
                <h1 className="text-2xl font-black text-gray-900 capitalize tracking-tight group-hover:text-red-600 transition-colors">
                    {details.name}
                </h1>

                <p className="text-[10px] font-bold text-gray-400 uppercase mt-2 tracking-widest">
                    Pokemon Species
                </p>
            </div>
            </Link>
            {/* Bottom Accent Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-900 group-hover:bg-red-500 transition-colors"></div>
        </div>
    );
};

export default PokemonCard;