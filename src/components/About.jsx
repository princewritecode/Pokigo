import React from 'react';

const About = () =>
{
    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            {/* Header Section */}
            <div className="text-center mb-16">
                <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-4 tracking-tighter italic">
                    ABOUT <span className="text-red-600 underline decoration-gray-900">POKIGO</span>
                </h1>
                <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
                    The ultimate digital companion for trainers. We bridge the gap between the wild world of Pokémon and the palm of your hand.
                </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div className="relative">
                    {/* Decorative Background Shape */}
                    <div className="absolute -top-4 -left-4 w-full h-full bg-red-100 rounded-3xl -z-10 rotate-3"></div>
                    <img
                        src="https://images.unsplash.com/photo-1613771404721-1f92d799e49f?q=80&w=2069&auto=format&fit=crop"
                        alt="Pokemon World"
                        className="rounded-3xl border-4 border-gray-900 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] object-cover h-96 w-full"
                    />
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl font-black text-gray-900 uppercase">Our Mission</h2>
                    <p className="text-gray-600 leading-relaxed">
                        Pokigo was founded on a simple belief: every trainer deserves instant access to the world's largest database of Pokémon knowledge. Whether you are checking stats for your next gym battle or discovering a new favorite species, our platform provides high-speed, real-time data directly from the PokéAPI.
                    </p>
                    <div className="flex gap-4">
                        <div className="bg-white border-2 border-gray-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            <span className="block text-2xl font-black text-red-600">1000+</span>
                            <span className="text-xs font-bold uppercase text-gray-400">Pokémon</span>
                        </div>
                        <div className="bg-white border-2 border-gray-900 p-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                            <span className="block text-2xl font-black text-red-600">Realtime</span>
                            <span className="text-xs font-bold uppercase text-gray-400">Data API</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* "What we offer" Cards */}
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { title: "Detailed Stats", desc: "View HP, Attack, Defense, and more with our custom visual stat bars.", icon: "📊" },
                    { title: "Official Artwork", desc: "See every Pokémon in high-definition official studio artwork.", icon: "🎨" },
                    { title: "Trainer Tools", desc: "Check types, abilities, and weight data to build your perfect team.", icon: "⚔️" }
                ].map((feature, index) => (
                    <div key={index} className="bg-white border-2 border-gray-900 p-8 rounded-2xl hover:bg-gray-50 transition-colors group">
                        <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">{feature.icon}</div>
                        <h3 className="text-xl font-black mb-2 uppercase italic">{feature.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                ))}
            </div>

            {/* Bottom Call to Action */}
            <div className="mt-20 bg-gray-900 text-white rounded-3xl p-10 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600 rounded-full -mr-16 -mt-16 blur-3xl opacity-50"></div>
                <h2 className="text-3xl font-black mb-6 italic">Ready to find your first partner?</h2>
                <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-black uppercase tracking-tighter hover:bg-red-600 hover:text-white transition-all transform hover:scale-105">
                    Start Your Journey
                </button>
            </div>
        </div>
    );
};

export default About;