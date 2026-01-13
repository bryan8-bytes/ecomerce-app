import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCartIcon, MagnifyingGlassIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';
import useProducts from '@/Hooks/useProducts';
import { ToastContainer, useToast } from '@/Components/Toast';

export default function Shop({ auth }) {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const { post, processing } = useForm({});
    const { products = [], loading } = useProducts(true);
    const { toasts, addToast, removeToast } = useToast();

    const categories = [...new Set(products.map((p) => p.category))].sort();

    const filteredProducts = products
        .filter((product) =>
            (product.name.toLowerCase().includes(search.toLowerCase()) ||
                product.description.toLowerCase().includes(search.toLowerCase())) &&
            (!selectedCategory || product.category === selectedCategory)
        )
        .sort((a, b) => {
            if (sortBy === 'name') return a.name.localeCompare(b.name);
            if (sortBy === 'price-asc') return a.price - b.price;
            if (sortBy === 'price-desc') return b.price - a.price;
            if (sortBy === 'stock') return b.stock - a.stock;
            return 0;
        });

    const handleAddToCart = (product) => {
        post(route('client.cart.add', product.id), {
            preserveScroll: true,
            onSuccess: () => {
                addToast(`"${product.name}" agregado al carrito`, 'success', 2000);
            },
            onError: () => {
                addToast('Error al agregar al carrito. Intenta de nuevo.', 'error', 3000);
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
                        Catálogo de Productos
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {filteredProducts.length} productos disponibles
                    </p>
                </motion.div>

                {/* Search and Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="mb-8 space-y-4"
                >
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Buscar productos por nombre o descripción..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                        >
                            <option value="">Todas las categorías</option>
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                        >
                            <option value="name">Ordenar por nombre</option>
                            <option value="price-asc">Precio: menor a mayor</option>
                            <option value="price-desc">Precio: mayor a menor</option>
                            <option value="stock">Más disponibilidad</option>
                        </select>
                    </div>
                </motion.div>

                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <p className="text-gray-500 dark:text-gray-400 text-lg">
                            Cargando productos...
                        </p>
                    </motion.div>
                )}

                {/* Products Grid */}
                {!loading && (
                    <>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-600 flex flex-col h-full"
                                >
                                    {/* Image Container - Fixed Size */}
                                    <div className="h-56 bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center overflow-hidden flex-shrink-0">
                                        {product.image ? (
                                            <img
                                                src={`/storage/${product.image}`}
                                                alt={product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="text-white text-6xl font-bold">
                                                {product.name.charAt(0)}
                                            </div>
                                        )}
                                    </div>

                                    {/* Content Container */}
                                    <div className="p-6 flex flex-col flex-1">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                            {product.category}
                                        </p>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2 flex-1">
                                            {product.description}
                                        </p>
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                                                ${Number(product.price).toFixed(2)}
                                            </span>
                                            <span className={`text-sm font-semibold ${
                                                product.stock > 0
                                                    ? 'text-green-600 dark:text-green-400'
                                                    : 'text-red-600 dark:text-red-400'
                                            }`}>
                                                {product.stock > 0 ? `${product.stock} en stock` : 'Agotado'}
                                            </span>
                                        </div>
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleAddToCart(product)}
                                            disabled={product.stock === 0 || processing}
                                            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                                                product.stock === 0 || processing
                                                    ? 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400 cursor-not-allowed'
                                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                            }`}
                                        >
                                            {processing ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                    Agregando...
                                                </>
                                            ) : (
                                                <>
                                                    <ShoppingCartIcon className="w-5 h-5" />
                                                    Agregar al Carrito
                                                </>
                                            )}
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {filteredProducts.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-12"
                            >
                                <p className="text-gray-500 dark:text-gray-400 text-lg">
                                    {search ? 'No hay productos que coincidan con tu búsqueda' : 'No hay productos disponibles'}
                                </p>
                            </motion.div>
                        )}
                    </>
                )}
            </div>
        </AuthenticatedLayout>
    );
}