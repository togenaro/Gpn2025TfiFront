import { Link, useLocation, useNavigate } from 'react-router-dom';
import { UserIcon } from '@heroicons/react/24/solid';
import { getCurrentUser, logout } from '../../../modules/auth/services/authService';

export function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = getCurrentUser();
    const isAdmin = user && user.role === 'Admin';

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="flex justify-between items-center mb-4 bg-white px-4 py-3 rounded-[18px] shadow-sm border border-gray-100">
            <div className="matsa-logo flex items-center gap-2">
                MATSA
            </div>
            <nav className="flex items-center gap-2">
                {!isAdmin && location.pathname !== '/admin' && (
                    <button type="button" className={`
                        matsa-nav-btn font-bold shadow-md transition-colors cursor-default
                        ${location.pathname === '/dashboard' ? "bg-matsa-blue text-white border-matsa-blue" : "bg-white text-matsa-blue border-matsa-blue"}
                    `}>Solicitar Turno</button>
                )}

                {isAdmin && (
                    <Link to="/admin" className={`
                        matsa-nav-btn font-bold shadow-md hover:bg-blue-700 transition-colors
                        ${location.pathname === '/admin' ? "bg-matsa-blue text-white border-matsa-blue" : "bg-white text-matsa-blue border-matsa-blue"}
                    `}>
                        Administrar
                    </Link>
                )}

                <button className="flex items-center gap-1 text-matsa-blue font-bold text-[13px] px-3 py-1.5 hover:bg-blue-50 rounded-full transition-colors">
                    <UserIcon className="w-5 h-5" />
                    Mi Perfil
                </button>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-red-600 font-bold text-[13px] px-3 py-1.5 hover:bg-red-50 rounded-full transition-colors"
                >
                    Cerrar Sesión
                </button>
            </nav>
        </header>
    );
}
