import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Iniciar Sesión" />

            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                <div className="text-center mb-6">
                    <motion.h1 initial={{ scale: 0.98 }} animate={{ scale: 1 }} transition={{ duration: 0.35 }} className="text-2xl font-bold text-blue-800">
                        Inicia sesión
                    </motion.h1>
                    <p className="mt-2 text-sm text-blue-600">Accede a tu cuenta para continuar</p>
                </div>

                {status && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 rounded-lg text-sm">
                        {status}
                    </motion.div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}>
                        <InputLabel htmlFor="email" value="Correo Electrónico" />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-1 block w-full border-gray-200 focus:ring-blue-500"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} className="mt-2" />
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.16 }}>
                        <InputLabel htmlFor="password" value="Contraseña" />
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-1 block w-full border-gray-200 focus:ring-blue-500"
                            autoComplete="current-password"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <InputError message={errors.password} className="mt-2" />
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.24 }} className="flex items-center justify-between">
                        <label className="flex items-center">
                            <Checkbox
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                            />
                            <span className="ms-2 text-sm text-blue-600">Recuérdame</span>
                        </label>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="underline text-sm text-blue-700 hover:text-blue-800"
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        )}
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                        <button type="submit" disabled={processing} className="w-full py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold transition-transform transform hover:scale-102 disabled:opacity-60">
                            {processing ? 'Entrando...' : 'Entrar'}
                        </button>
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.36 }} className="mt-4 border-t pt-4">
                        <p className="text-center text-sm text-blue-600 dark:text-gray-400 mb-3">O inicia sesión con</p>
                        <div className="flex gap-2">
                            <a href={route('google.redirect')} className="flex-1 px-4 py-2 bg-white border border-blue-100 rounded-lg font-semibold text-sm text-blue-700 hover:shadow-md transition transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2 overflow-visible">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path d="M12 11.2v2.8h4.9c-.2 1.2-.9 2.2-1.9 2.9l3 2.3c1.8-1.6 3-4 3-7 0-.5 0-1-.1-1.5H12z" fill="#4285F4"/>
                                    <path d="M4.9 13.3c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8L2 7.4C1 9.5 1 11.9 2.2 14l2.7-0.7z" fill="#34A853"/>
                                    <path d="M6.7 6.7l2 1.5c1.2-1.1 2.9-1.8 4.8-1.8 1.3 0 2.5.3 3.5.9l2.3-2.3C18.7 3 15.7 2 12 2 8.4 2 6 3.6 6.7 6.7z" fill="#FBBC05"/>
                                    <path d="M21.7 20.6l-2.7-2.1c-0.9 0.6-2 0.9-3.2 0.9-2.1 0-4-1-5.2-2.6L4 18.6C6 20.6 8.8 22 12 22c3.2 0 6-1.3 8-3.4z" fill="#EA4335"/>
                                </svg>
                                <span className="sr-only">Iniciar sesión con Google</span>
                                <span>Google</span>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }} className="text-center mt-4">
                        <p className="text-sm text-blue-600 dark:text-gray-400">
                            ¿No tienes cuenta? <Link href={route('register')} className="font-semibold text-blue-700">Regístrate aquí</Link>
                        </p>
                    </motion.div>
                </form>
            </motion.div>
        </GuestLayout>
    );
}
