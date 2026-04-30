import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout()
{
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Outlet /> {/* This is where Home or Dashboard will appear */}
            </main>
            <Footer></Footer>
        </div>
    );
}