import { Link } from "react-router";
const Navbar = () =>
{
    // This function handles the styling for active vs inactive links
    const getLinkStyle = ({ isActive }) =>
        `text-sm font-bold uppercase tracking-widest transition-all duration-300 ${isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-yellow-200"
        }`;

    return (
        <nav className="bg-red-600 border-b-4 border-gray-900 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo Section */}
                    <div className="flex items-center gap-3 group cursor-pointer">
                        {/* Minimalist Pokéball Icon */}
                        <div className="w-10 h-10 bg-white rounded-full border-2 border-gray-900 relative overflow-hidden flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
                            <div className="absolute top-0 w-full h-1/2 bg-red-500 border-b-2 border-gray-900"></div>
                            <div className="z-10 w-3 h-3 bg-white border-2 border-gray-900 rounded-full"></div>
                        </div>

                        <Link to='/'> <span className="text-2xl font-black text-white italic tracking-tighter">
                            POKI<span className="text-gray-900">GO</span>
                        </span></Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-10">
                        <Link to="/" className={getLinkStyle}>
                            Home
                        </Link>
                        <Link to="/about" className={getLinkStyle}>
                            About
                        </Link>
                        <Link to="/contact" className={getLinkStyle}>
                            Contact
                        </Link>
                    </div>

                    {/* Catch Em All Button (Decorative) */}
                    <div className="hidden md:block">
                        <button className="bg-gray-900 text-white px-5 py-2 rounded-full text-xs font-bold uppercase hover:bg-white hover:text-gray-900 transition-colors border-2 border-transparent hover:border-gray-900">
                            Catch 'Em All
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;