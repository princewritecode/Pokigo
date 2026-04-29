import { NavLink } from "react-router-dom";

export default function Header()
{
    return (
        <header style={{ borderBottom: '1px solid #ccc', padding: '10px' }}>
            <nav>
                <ul style={{ display: 'flex', gap: '15px', listStyle: 'none' }}>
                    <li>
                        <NavLink to="/" end>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">About</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">Contact</NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}