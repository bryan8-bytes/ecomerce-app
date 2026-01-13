import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrashIcon, ArrowLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm, Link } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import { ToastContainer, useToast } from '@/Components/Toast';

export default function Cart({ items = [], total = 0, auth }) {
    const { delete: deleteItem, patch: updateItem, processing } = useForm({});
    const [quantities, setQuantities] = useState(
        items.reduce((acc, item) => {
            acc[item.id] = item.quantity;
            return acc;
        }, {})
    );
    const { toasts, addToast, removeToast } = useToast();

    const handleRemove = (itemId) => {
        deleteItem(route('client.cart.destroy', itemId), {
            preserveScroll: true,
            onSuccess: () => {
                addToast('Artículo removido del carrito', 'success', 2000);
            },
            onError: () => {
                addToast('Error al remover del carrito', 'error', 3000);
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
                        Mi Carrito
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {items.length === 0 ? 'Tu carrito está vacío' : `Tienes ${items.length} artículos en tu carrito`}
                    </p>
                </motion.div>

                {items.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="lg:col-span-2"
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                                <div className="space-y-4 p-6">
                                    {items.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
                                        >
                                            {item.product.image && (
                                                <img
                                                    src={`/storage/${item.product.image}`}
                                                    alt={item.product.name}
                                                    className="w-24 h-24 object-cover rounded-lg"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                                                    {item.product.name}
                                                </h3>
                                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                                                    {item.product.category}
                                                </p>
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-2">
                                                        <label className="text-sm text-gray-600 dark:text-gray-400">
                                                            Cantidad:
                                                        </label>
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            value={quantities[item.id] || item.quantity}
                                                            onChange={(e) =>
                                                                setQuantities({
                                                                    ...quantities,
                                                                    [item.id]: parseInt(e.target.value),
                                                                })
                                                            }
                                                            className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right flex flex-col justify-between">
                                                <div>
                                                    <p className="font-bold text-indigo-600 dark:text-indigo-400">
                                                        ${(Number(item.product.price) * item.quantity).toFixed(2)}
                                                    </p>
                                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                                        ${Number(item.product.price).toFixed(2)} c/u
                                                    </p>
                                                </div>
                                                <motion.button
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => handleRemove(item.id)}
                                                    disabled={processing}
                                                    className="text-red-500 hover:text-red-700 p-2"
                                                >
                                                    <TrashIcon className="w-5 h-5" />
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Cart Summary */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 sticky top-8">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                    Resumen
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
                                        <span>Impuesto (13%):</span>
                                        <span>${(Number(total) * 0.13).toFixed(2)}</span>
                                    </div>
                                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex justify-between">
                                        <span className="font-bold text-gray-900 dark:text-white">Total:</span>
                                        <span className="font-bold text-2xl text-indigo-600 dark:text-indigo-400">
                                            ${(Number(total) * 1.13).toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        Inertia.visit(route('client.checkout.show'));
                                    }}
                                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-colors flex items-center justify-center gap-2 mb-4 disabled:opacity-50"
                                    disabled={processing}
                                >
                                    {processing ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Procesando...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircleIcon className="w-5 h-5" />
                                            Proceder al Pago
                                        </>
                                    )}
                                </motion.button>

                                <Link
                                    href={route('client.shop')}
                                    className="w-full py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-bold transition-colors flex items-center justify-center gap-2 block text-center"
                                >
                                    <ArrowLeftIcon className="w-5 h-5" />
                                    Continuar Comprando
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                            Tu carrito está vacío
                        </p>
                        <Link
                            href={route('client.shop')}
                            className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
                        >
                            Explorar Productos
                        </Link>
                    </motion.div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
