import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, ShoppingCartIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm, Link } from '@inertiajs/react';
import { ToastContainer, useToast } from '@/Components/Toast';

export default function Checkout({ items = [], total = 0, auth }) {
    const { post, processing } = useForm({});
    const { toasts, addToast, removeToast } = useToast();

    const handleCheckout = () => {
        post(route('client.checkout.process'), {
            preserveScroll: true,
            onSuccess: () => {
                addToast('¡Compra completada exitosamente!', 'success', 2000);
            },
            onError: () => {
                addToast('Error al procesar la compra. Intenta de nuevo.', 'error', 3000);
            },
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <ToastContainer toasts={toasts} removeToast={removeToast} />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Finalizar Compra
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Revisa tu orden antes de completar la compra
                    </p>
                </motion.div>

                {items.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Order Items */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="lg:col-span-2"
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                    Artículos del Pedido
                                </h2>

                                <div className="space-y-4">
                                    {items.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0"
                                        >
                                            <div className="flex gap-4">
                                                {item.product.image && (
                                                    <img
                                                        src={`/storage/${item.product.image}`}
                                                        alt={item.product.name}
                                                        className="w-20 h-20 object-cover rounded"
                                                    />
                                                )}
                                                <div className="flex-1">
                                                    <h3 className="font-bold text-gray-900 dark:text-white">
                                                        {item.product.name}
                                                    </h3>
                                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                                        {item.product.category}
                                                    </p>
                                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                                                        Cantidad: {item.quantity}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-indigo-600 dark:text-indigo-400">
                                                        ${(Number(item.product.price) * item.quantity).toFixed(2)}
                                                    </p>
                                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                                        ${Number(item.product.price).toFixed(2)} c/u
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Order Summary */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 sticky top-8">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                    Resumen de Compra
                                </h2>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                        <span>Subtotal:</span>
                                        <span>${Number(total).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                        <span>Envío:</span>
                                        <span>Gratis</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                        <span>Impuesto:</span>
                                        <span>${(Number(total) * 0.13).toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between">
                                        <span className="font-bold text-gray-900 dark:text-white">Total:</span>
                                        <span className="font-bold text-2xl text-indigo-600 dark:text-indigo-400">
                                            ${(Number(total) * 1.13).toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                {/* Customer Info */}
                                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                                        Información del Cliente
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        {auth?.user?.name ?? 'Usuario'}
                                    </p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        {auth?.user?.email ?? ''}
                                    </p>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleCheckout}
                                    disabled={processing}
                                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
                                >
                                    {processing ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Procesando...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircleIcon className="w-5 h-5" />
                                            Completar Compra
                                        </>
                                    )}
                                </motion.button>

                                <Link
                                    href={route('client.cart.index')}
                                    className="w-full py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-semibold flex items-center justify-center gap-2 mt-3 transition-colors"
                                >
                                    <ArrowLeftIcon className="w-5 h-5" />
                                    Volver al Carrito
                                </Link>

                                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
                                    Al hacer clic en "Completar Compra", aceptas nuestros términos y condiciones
                                </p>
                            </div>
                        </motion.div>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <ShoppingCartIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                            Tu carrito está vacío
                        </p>
                        <Link
                            href={route('client.shop')}
                            className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
                        >
                            Continuar Comprando
                        </Link>
                    </motion.div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
