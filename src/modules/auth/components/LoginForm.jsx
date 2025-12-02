import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import { Button } from '../../../shared/ui/atoms/Button';
import { Input } from '../../../shared/ui/atoms/Input';
import { Label } from '../../../shared/ui/atoms/Label';

export function LoginForm() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loginError, setLoginError] = useState(null);
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        setLoginError(null);
        try {
            const user = await login(data.documentNumber, data.password);

            if (user.role === 'Admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (error) {
            console.error(error);
            setLoginError("Credenciales inválidas. Intente nuevamente.");
        }
    };

    return (
        <div className="bg-white p-8 rounded-[18px] shadow-lg border-gray-100">
            <div className="text-center mb-8">
                <div className="matsa-logo text-[45px] justify-center mb-3">MATSA</div>
                <h2 className="text-2xl font-bold text-gray-800">Iniciar Sesión</h2>
                <p className="text-gray-500 text-sm mt-2">Ingrese sus datos para continuar</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <Label>DNI</Label>
                    <Input
                        {...register('documentNumber', { required: 'El DNI es requerido' })}
                        type="text"
                        placeholder="Ingrese su DNI"
                        error={errors.documentNumber?.message}
                    />
                </div>

                <div>
                    <Label>Contraseña</Label>
                    <Input
                        {...register('password', { required: 'La contraseña es requerida' })}
                        type="password"
                        placeholder="Ingrese su contraseña"
                        error={errors.password?.message}
                    />
                </div>

                {loginError && (
                    <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg text-center">
                        {loginError}
                    </div>
                )}

                <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                >
                    Ingresar
                </Button>
            </form>
        </div>
    );
}
