import { Link } from "react-router";

const Footer = () =>
{
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white border-t-8 border-red-600 mt-20">
            <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-white rounded-full border-2 border-red-500 flex items-center justify-center">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                            </div>
                            <span className="text-2xl font-black italic tracking-tighter">
                                POKI<span className="text-red-500">GO</span>
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            The world's most advanced digital Pokédex. Built for trainers, by trainers. Catch 'em all with data-driven precision.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6">Navigation</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><Link to="/" className="text-gray-400 hover:text-red-500 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-red-500 transition-colors">About Project</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-red-500 transition-colors">Contact Me</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Developer Info */}
                    <div>
                        <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6">Developer</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <li>
                                <a href="https://portfolio-flame-beta-61.vercel.app/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                    My Portfolio
                                </a>
                            </li>
                            <li className="text-gray-400">Prince Patel</li>
                            <li className="text-red-500 text-xs">Available for Hire</li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter/CTA */}
                    <div>
                        <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6">Stay Updated</h3>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Trainer Email"
                                className="bg-gray-800 border-none rounded-l-lg px-4 py-2 text-sm focus:ring-2 focus:ring-red-500 w-full"
                            />
                            <button className="bg-red-600 px-4 py-2 rounded-r-lg hover:bg-red-700 transition-colors">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                        © {currentYear} PokiGo. Data provided by PokéAPI.
                    </p>
                    <div className="flex gap-6 text-gray-500">
                        <span className="text-[10px] font-black italic opacity-50">#GottaCatchEmAll</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-bold uppercase">System Status: Online</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;