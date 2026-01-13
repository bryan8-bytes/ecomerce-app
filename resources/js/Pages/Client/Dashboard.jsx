import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBagIcon, ShoppingCartIcon, CreditCardIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Dashboard({ auth }) {
    const stats = [
        {
            title: 'Productos en Carrito',
            value: '3',
            icon: ShoppingCartIcon,
            color: 'indigo',
        },
        {
            title: 'Compras Completadas',
            value: '5',
            icon: ShoppingBagIcon,
            color: 'green',
        },
        {
            title: 'Monto Total Gastado',
            value: '$250.50',
            icon: CreditCardIcon,
            color: 'purple',
        },
    ];

    return (
        <AuthenticatedLayout user={auth.user}>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-bold text-blue-800 mb-2">
                        Hola, {auth?.user?.name ?? 'Usuario'}
                    </h1>
                    <p className="text-blue-600">
                        Bienvenido a tu panel de control
                    </p>
                </motion.div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white/80 rounded-lg shadow-lg p-6 border border-blue-100"
                            >
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mb-4">
                                    <Icon className="w-6 h-6 text-blue-700" />
                                </div>
                                <p className="text-blue-600 text-sm mb-1">
                                    {stat.title}
                                </p>
                                <p className="text-2xl font-bold text-blue-700">
                                    {stat.value}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    <div className="bg-blue-50 rounded-lg shadow-lg p-8 border border-blue-100">
                        <h2 className="text-2xl font-bold text-blue-800 mb-4">
                            Continuar Comprando
                        </h2>
                        <p className="text-blue-600 mb-6">
                            Explora nuestro catálogo y descubre nuevos productos para tu tienda
                        </p>
                        <Link
                            href={route('client.shop')}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors"
                        >
                            Ver Catálogo
                            <ArrowRightIcon className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="bg-blue-50 rounded-lg shadow-lg p-8 border border-blue-100">
                        <h2 className="text-2xl font-bold text-blue-800 mb-4">
                            Mi Carrito
                        </h2>
                        <p className="text-blue-600 mb-6">
                            Revisa los artículos en tu carrito y finaliza tu compra
                        </p>
                        <Link
                            href={route('client.cart.index')}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
                        >
                            Ver Carrito
                            <ArrowRightIcon className="w-5 h-5" />
                        </Link>
                    </div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8 bg-white/80 rounded-lg shadow-lg p-8 border border-blue-100"
                >
                    <h2 className="text-2xl font-bold text-blue-800 mb-6">
                        Compras Recientes
                    </h2>
                    <p className="text-blue-600">
                        No hay compras recientes. ¡Comienza a comprar ahora!
                    </p>
                </motion.div>
            </div>
        </AuthenticatedLayout>
    );
}