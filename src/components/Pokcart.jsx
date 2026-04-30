import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removePok } from '../../utils/pokeslice'; // Adjust path to your slice
import { Link } from 'react-router';

const Pokcart = () =>
{
    const items = useSelector((state) => state.cart.data);
    const dispatch = useDispatch();

    if (items.length === 0)
    {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6 border-4 border-dashed border-gray-300">
                    <span className="text-4xl opacity-20">🛒</span>
                </div>
                <h2 className="text-3xl font-black text-gray-900 uppercase italic">Your Team is Empty!</h2>
                <p className="text-gray-500 mt-2 mb-8">Go back to the Pokedex and catch some partners.</p>
                <Link to="/" className="bg-red-600 text-white px-8 py-3 rounded-full font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                    Browse Pokemon
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-5xl font-black text-gray-900 italic tracking-tighter">MY <span className="text-red-600">TEAM</span></h1>
                    <p className="text-gray-400 font-bold uppercase text-xs tracking-[0.2em] mt-2">Squad size: {items.length} / 6</p>
                </div>
                <button
                    onClick={() => dispatch(clearCart())}
                    className="text-xs font-black text-red-600 hover:underline uppercase tracking-widest"
                >
                    Release All
                </button>
            </div>

            <div className="space-y-4">
                {items.map((pokemon) => (
                    <div
                        key={pokemon.id}
                        className="group bg-white border-4 border-gray-900 p-4 rounded-2xl flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] transition-all"
                    >
                        <div className="flex items-center gap-6">
                            {/* Small Poke-Thumbnail */}
                            <div className="w-20 h-20 bg-gray-100 rounded-xl border-2 border-gray-900 flex items-center justify-center relative overflow-hidden">
                                <img
                                    src={pokemon.sprites?.front_default}
                                    alt={pokemon.name}
                                    className="w-16 h-16 z-10"
                                />
                                <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                            </div>

                            <div>
                                <h3 className="text-xl font-black text-gray-900 capitalize italic leading-none">{pokemon.name}</h3>
                                <div className="flex gap-2 mt-2">
                                    {pokemon.types?.map(t => (
                                        <span key={t.type.name} className="text-[10px] font-bold uppercase px-2 py-0.5 bg-gray-900 text-white rounded">
                                            {t.type.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <Link
                                to={`/pokinfo/${pokemon.id}`}
                                className="hidden sm:block text-xs font-black text-gray-400 hover:text-gray-900 uppercase tracking-widest transition-colors"
                            >
                                View Stats
                            </Link>
                            <button
                                onClick={() => dispatch(removePok(pokemon.id))}
                                className="bg-red-100 text-red-600 p-3 rounded-xl border-2 border-transparent hover:border-red-600 hover:bg-red-600 hover:text-white transition-all"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Summary Card */}
            <div className="mt-12 bg-gray-900 text-white p-8 rounded-[2rem] border-4 border-gray-900 shadow-[12px_12px_0px_0px_rgba(220,38,38,1)] flex justify-between items-center">
                <div>
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest">Adventure Status</p>
                    <h2 className="text-2xl font-black italic mt-1">Ready for Battle!</h2>
                </div>
                <button className="bg-white text-gray-900 px-10 py-4 rounded-full font-black uppercase italic hover:bg-red-600 hover:text-white transition-all transform hover:scale-105">
                    Save Squad
                </button>
            </div>
        </div>
    );
};

export default Pokcart;