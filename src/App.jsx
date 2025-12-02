import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './modules/auth/pages/LoginPage';
import { PatientAppointmentsPage } from './modules/appointments/pages/PatientAppointmentsPage';
import { AdminAppointmentsPage } from './modules/appointments/pages/AdminAppointmentsPage';
import { getCurrentUser } from './modules/auth/services/authService';
import { MainLayout } from './shared/ui/templates/MainLayout';

function ProtectedRoute({ children, role }) {
    const user = getCurrentUser();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/dashboard" element={
                <ProtectedRoute role="Patient">
                    <MainLayout><PatientAppointmentsPage /></MainLayout>
                </ProtectedRoute>
            } />

            <Route path="/admin" element={
                <ProtectedRoute role="Admin">
                    <MainLayout><AdminAppointmentsPage /></MainLayout>
                </ProtectedRoute>
            } />

            <Route path="*" element={<div>Página no encontrada</div>} />
        </Routes>
    );
}

export default function App() {
    return (
        <Router>
            <AppRoutes />
        </Router>
    );
}
