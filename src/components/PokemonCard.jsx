import React from 'react';
import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { addPok } from '../../utils/pokeslice';

const PokemonCard = ({ details, ids }) =>
{
    const dispatch = useDispatch();


    return (
        <div className="group relative bg-white border-4 border-gray-900 rounded-2xl p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden min-h-[250px]">

            {/* Background Decor */}
            <div className="absolute -right-4 -bottom-6 text-gray-100 text-9xl font-black italic opacity-20 group-hover:text-red-500/10 transition-colors pointer-events-none">
                P
            </div>

            {/* Header Area */}
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-gray-900 shadow-sm animate-pulse"></div>
                    <span className="text-[10px] font-black text-gray-400 tracking-tighter uppercase">#{String(ids).padStart(3, '0')}</span>
                </div>

                <h1 className="text-3xl font-black text-gray-900 capitalize tracking-tighter leading-tight group-hover:text-red-600 transition-colors">
                    {details.name}
                </h1>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    Standard Species
                </p>
            </div>

            {/* Organized Action Buttons */}
            <div className="relative z-10 mt-8 flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                    {/* Add to Team Button */}
                    <button
                        onClick={(e) =>
                        {
                            e.preventDefault();
                            dispatch(addPok(details));
                            console.log(`Added ${details.name} to cart`);
                        }}
                        className="hover:cursor-pointer bg-gray-900 text-white text-[10px] font-black uppercase py-3 rounded-lg border-2 border-gray-900 hover:bg-white hover:text-gray-900 transition-all active:scale-95"
                    >
                        + Add
                    </button>

                    {/* More Details Link Button */}
                    <Link
                        to={`/pokinfo/${ids}`}
                        className="bg-red-600 text-white text-[10px] font-black uppercase py-3 rounded-lg border-2 border-gray-900 text-center hover:bg-white hover:text-red-600 transition-all active:scale-95"
                    >
                        Details
                    </Link>
                </div>
            </div>

            {/* Subtle Texture/Accent */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-gray-900"></div>
        </div>
    );
};

export default PokemonCard;