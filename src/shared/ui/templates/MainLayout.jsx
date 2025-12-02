import { useLocation } from 'react-router-dom';
import { Navbar } from '../organisms/Navbar';
import { Footer } from '../organisms/Footer';

export function MainLayout({ children }) {
    const location = useLocation();
    const isLogin = location.pathname === '/login';

    return (
        <div className="matsa-page">
            <div className="matsa-shell">
                {!isLogin && <Navbar />}
                <main className="matsa-panel min-h-[600px]">
                    {children}
                </main>
                {!isLogin && <Footer />}
            </div>
        </div>
    );
}
