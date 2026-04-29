import React from 'react';

const Contact = () =>
{
    return (
        <div className="max-w-5xl mx-auto px-4 py-16">
            {/* Main Container */}
            <div className="bg-white border-4 border-gray-900 rounded-[2rem] shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col md:flex-row">

                {/* Left Side: Contact Info */}
                <div className="bg-red-600 p-10 md:w-2/5 text-white flex flex-col justify-between">
                    <div>
                        <h1 className="text-5xl font-black italic tracking-tighter mb-6">GET IN <br />TOUCH</h1>
                        <p className="text-red-100 font-medium leading-relaxed">
                            Have a question about PokiGo? Or perhaps a project idea? I'm always open to discussing new opportunities.
                        </p>
                    </div>

                    <div className="mt-12 space-y-6">
                        {/* Email Card */}
                        <div className="group bg-red-700/50 p-4 rounded-2xl border border-red-400/30 hover:bg-white hover:text-red-600 transition-all duration-300">
                            <p className="text-[10px] uppercase font-black tracking-widest opacity-70 mb-1">Email Me</p>
                            <a href="mailto:princewritecode@gmail.com" className="text-sm md:text-base font-bold break-all">
                                princewritecode@gmail.com
                            </a>
                        </div>

                        {/* Portfolio Card */}
                        <a
                            href="https://portfolio-flame-beta-61.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block group bg-gray-900 p-4 rounded-2xl border border-gray-700 hover:bg-white hover:text-gray-900 transition-all duration-300"
                        >
                            <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-1">My Work</p>
                            <p className="text-sm md:text-base font-bold">View Full Portfolio &rarr;</p>
                        </a>
                    </div>
                </div>

                {/* Right Side: Message Form */}
                <div className="p-10 md:w-3/5 bg-white">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-xs font-black uppercase text-gray-400 mb-2">Your Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-red-500 focus:outline-none transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-red-500 focus:outline-none transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase text-gray-400 mb-2">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="What's on your mind?"
                                    className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-red-500 focus:outline-none transition-colors resize-none"
                                ></textarea>
                            </div>
                        </div>

                        <button className="w-full bg-red-600 text-white font-black uppercase tracking-widest py-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                            Send Message
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center gap-6">
                        {/* Simple Social Placeholder Icons */}
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Connect with me:</span>
                        <div className="flex gap-4">
                            {/* Add your actual social icons here */}
                            <div className="w-5 h-5 bg-gray-200 rounded-full"></div>
                            <div className="w-5 h-5 bg-gray-200 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;