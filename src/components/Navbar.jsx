import { Link, NavLink } from "react-router"; // Use NavLink for active styling
import { useSelector } from "react-redux";

const Navbar = () =>
{
    // FIX: Access the 'items' array inside your 'cart' state
    const cartItems = useSelector((state) => state.cart.data);

    // The actual count is the length of that array
    const cartCount = cartItems.length;

    const getLinkStyle = ({ isActive }) =>
        `text-sm font-bold uppercase tracking-widest transition-all duration-300 py-2 ${isActive
            ? "text-yellow-400 border-b-2 border-yellow-400"
            : "text-white hover:text-yellow-200"
        }`;

    return (
        <nav className="bg-red-600 border-b-4 border-gray-900 shadow-2xl sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-white rounded-full border-2 border-gray-900 relative overflow-hidden flex items-center justify-center group-hover:rotate-180 transition-transform duration-500 shadow-md">
                            <div className="absolute top-0 w-full h-1/2 bg-red-500 border-b-2 border-gray-900"></div>
                            <div className="z-10 w-3 h-3 bg-white border-2 border-gray-900 rounded-full"></div>
                        </div>
                        <span className="text-2xl font-black text-white italic tracking-tighter">
                            POKI<span className="text-gray-900">GO</span>
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-10">
                        {/* Using NavLink ensures getLinkStyle receives the 'isActive' boolean */}
                        <NavLink to="/" className={getLinkStyle}>Home</NavLink>
                        <NavLink to="/about" className={getLinkStyle}>About</NavLink>
                        <NavLink to="/contact" className={getLinkStyle}>Contact</NavLink>
                    </div>

                    {/* Action Section */}
                    <div className="flex items-center gap-6">
                        <Link to="/cart" className="relative group p-2">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-7 w-7 text-white group-hover:text-yellow-400 transition-colors"
                                fill="none" viewBox="0 0 24 24" stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>

                            {/* UPDATED: Dynamic Badge */}
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-red-600 animate-bounce">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        <div className="hidden lg:block">
                            <button className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase hover:bg-white hover:text-gray-900 transition-all border-2 border-transparent hover:border-gray-900 shadow-md active:scale-95">
                                Catch 'Em All
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;