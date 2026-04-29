import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

export default function RootLayout()
{
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Outlet /> {/* This is where Home or Dashboard will appear */}
            </main>
            <footer>© 2026 My App</footer>
        </div>
    );
}