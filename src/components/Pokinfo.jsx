import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';

const Pokinfo = () =>
{
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();

    useEffect(() =>
    {
        const fetchData = async () =>
        {
            try
            {
                setLoading(true);
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
                const data = await response.json();
                setPokemon(data);
            } catch (error)
            {
                console.error("Error fetching Pokemon:", error);
            } finally
            {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
        </div>
    );

    if (!pokemon) return <div className="text-center text-white">Pokemon not found.</div>;

    // Extracting the high-quality official artwork
    const officialImage = pokemon.sprites?.other?.['official-artwork']?.front_default;

    return (
        <div className="max-w-4xl mx-auto p-4">
            {/* Back Button */}
            <Link to="/" className="inline-block mb-6 text-sm font-bold text-gray-500 hover:text-red-600 transition-colors">
                &larr; BACK TO POKEDEX
            </Link>

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-gray-900 flex flex-col md:flex-row">

                {/* Left Side: Visuals */}
                <div className="bg-red-500 w-full md:w-1/2 p-8 flex flex-col items-center justify-center relative">
                    <span className="absolute top-4 left-6 text-white/30 text-6xl font-black italic">
                        #{String(pokemon.id).padStart(3, '0')}
                    </span>
                    <img
                        src={officialImage}
                        alt={pokemon.name}
                        className="w-64 h-64 object-contain z-10 drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)]"
                    />
                    <div className="mt-4 flex gap-2">
                        {pokemon.types.map(t => (
                            <span key={t.type.name} className="px-4 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xs font-bold uppercase">
                                {t.type.name}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Right Side: Stats & Info */}
                <div className="w-full md:w-1/2 p-8 bg-white">
                    <h1 className="text-4xl font-black text-gray-900 capitalize mb-6 tracking-tight">
                        {pokemon.name}
                    </h1>

                    <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <p className="text-[10px] text-gray-400 uppercase font-bold">Height</p>
                            <p className="text-lg font-bold text-gray-800">{pokemon.height / 10} m</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <p className="text-[10px] text-gray-400 uppercase font-bold">Weight</p>
                            <p className="text-lg font-bold text-gray-800">{pokemon.weight / 10} kg</p>
                        </div>
                    </div>

                    {/* Base Stats Section */}
                    <div className="space-y-4">
                        <h2 className="text-sm font-black uppercase text-gray-400 tracking-widest">Base Stats</h2>
                        {pokemon.stats.map(s => (
                            <div key={s.stat.name}>
                                <div className="flex justify-between text-xs font-bold mb-1 uppercase text-gray-600">
                                    <span>{s.stat.name}</span>
                                    <span>{s.base_stat}</span>
                                </div>
                                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-red-500 h-full transition-all duration-1000"
                                        style={{ width: `${(s.base_stat / 255) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Abilities */}
                    <div className="mt-8">
                        <h2 className="text-sm font-black uppercase text-gray-400 tracking-widest mb-3">Abilities</h2>
                        <div className="flex flex-wrap gap-2">
                            {pokemon.abilities.map(a => (
                                <span key={a.ability.name} className="px-3 py-1 bg-gray-900 text-white text-[10px] font-bold uppercase rounded-lg">
                                    {a.ability.name.replace('-', ' ')}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Pokinfo;