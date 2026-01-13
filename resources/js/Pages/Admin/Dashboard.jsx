import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from '@inertiajs/react';
import {
    PlusIcon,
    MagnifyingGlassIcon,
    PencilSquareIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import AdminLayout from '@/Layouts/AdminLayout';
import useProducts from '@/Hooks/useProducts';
import { ToastContainer, useToast } from '@/Components/Toast';

const Dashboard = ({ filters = {} }) => {
    const [search, setSearch] = useState(filters.search || '');
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const { toasts, addToast, removeToast } = useToast();

    const { data, setData, post, put, delete: deleteProduct, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        image: null,
    });

    const { products = [], loading, refetch } = useProducts(true);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!data.name || !data.description || !data.price || !data.stock || !data.category) {
            addToast('Por favor completa todos los campos requeridos', 'warning', 3000);
            return;
        }

        if (data.price <= 0) {
            addToast('El precio debe ser mayor a 0', 'error', 3000);
            return;
        }

        if (data.stock < 0) {
            addToast('El stock no puede ser negativo', 'error', 3000);
            return;
        }

        if (editingProduct) {
            put(route('admin.products.update', editingProduct.id), {
                onSuccess: () => {
                    addToast('Producto actualizado correctamente', 'success', 2000);
                    setShowModal(false);
                    setEditingProduct(null);
                    setData({ name: '', description: '', price: '', stock: '', category: '', image: null });
                    setTimeout(refetch, 500);
                },
                onError: () => {
                    addToast('Error al actualizar el producto. Intenta de nuevo.', 'error', 3000);
                },
            });
        } else {
            post(route('admin.products.store'), {
                onSuccess: () => {
                    addToast('Producto creado correctamente', 'success', 2000);
                    setShowModal(false);
                    setData({ name: '', description: '', price: '', stock: '', category: '', image: null });
                    setTimeout(refetch, 500);
                },
                onError: () => {
                    addToast('Error al crear el producto. Intenta de nuevo.', 'error', 3000);
                },
            });
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setData({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            category: product.category,
            image: null,
        });
        setShowModal(true);
    };

    const handleDelete = (productId) => {
        deleteProduct(route('admin.products.destroy', productId), {
            onSuccess: () => {
                addToast('Producto eliminado correctamente', 'success', 2000);
                setShowDeleteConfirm(null);
                setTimeout(refetch, 500);
            },
            onError: () => {
                addToast('Error al eliminar el producto. Intenta de nuevo.', 'error', 3000);
            },
        });
    };

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout>
            <ToastContainer toasts={toasts} removeToast={removeToast} />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Gestión de Productos
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Crea, edita y elimina productos del catálogo
                    </p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="mb-6 flex gap-4"
                >
                    <div className="relative flex-1">
                        <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            setEditingProduct(null);
                            setData({ name: '', description: '', price: '', stock: '', category: '', image: null });
                            setShowModal(true);
                        }}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5" />
                        Crear Producto
                    </motion.button>
                </motion.div>

                {/* Modal for Creating/Editing Products */}
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                {editingProduct ? 'Editar Producto' : 'Crear Nuevo Producto'}
                            </h2>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Nombre del Producto *"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`w-full px-3 py-2 border rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                                                errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                            }`}
                                        />
                                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <input
                                            type="number"
                                            step="0.01"
                                            placeholder="Precio *"
                                            value={data.price}
                                            onChange={(e) => setData('price', e.target.value)}
                                            className={`w-full px-3 py-2 border rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                                                errors.price ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                            }`}
                                        />
                                        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
                                    </div>
                                    <div>
                                        <input
                                            type="number"
                                            placeholder="Stock *"
                                            value={data.stock}
                                            onChange={(e) => setData('stock', e.target.value)}
                                            className={`w-full px-3 py-2 border rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                                                errors.stock ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                            }`}
                                        />
                                        {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock}</p>}
                                    </div>
                                    <div className="col-span-2">
                                        <input
                                            type="text"
                                            placeholder="Categoría *"
                                            value={data.category}
                                            onChange={(e) => setData('category', e.target.value)}
                                            className={`w-full px-3 py-2 border rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                                                errors.category ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                            }`}
                                        />
                                        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                                    </div>
                                    <div className="col-span-2">
                                        <textarea
                                            placeholder="Descripción *"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            rows="3"
                                            className={`w-full px-3 py-2 border rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                                                errors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                            }`}
                                        />
                                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                                    </div>
                                    <div className="col-span-2">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setData('image', e.target.files[0])}
                                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        />
                                        <p className="text-gray-500 text-sm mt-1">PNG, JPG hasta 5MB</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 justify-end">
                                    <motion.button
                                        type="button"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setShowModal(false)}
                                        className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-500"
                                        disabled={processing}
                                    >
                                        Cancelar
                                    </motion.button>
                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-semibold disabled:opacity-50"
                                        disabled={processing}
                                    >
                                        {processing ? 'Guardando...' : (editingProduct ? 'Actualizar' : 'Crear')} Producto
                                    </motion.button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}

                {/* Delete Confirmation Modal */}
                {showDeleteConfirm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                Confirmar Eliminación
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                ¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.
                            </p>
                            <div className="flex gap-4 justify-end">
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowDeleteConfirm(null)}
                                    className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-500"
                                    disabled={processing}
                                >
                                    Cancelar
                                </motion.button>
                                <motion.button
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleDelete(showDeleteConfirm)}
                                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-semibold disabled:opacity-50"
                                    disabled={processing}
                                >
                                    {processing ? 'Eliminando...' : 'Eliminar'}
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Products Grid */}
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
                                    className="bg-white dark:bg-gray-700 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 flex flex-col h-full overflow-hidden"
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
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                                            {product.description}
                                        </p>
                                        <div className="mb-4 flex justify-between items-center">
                                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                                                ${Number(product.price).toFixed(2)}
                                            </span>
                                            <span className="text-gray-600 dark:text-gray-400 text-sm">
                                                Stock: {product.stock}
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <motion.button
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => handleEdit(product)}
                                                className="flex-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded font-semibold flex items-center justify-center gap-2 transition-colors"
                                            >
                                                <PencilSquareIcon className="w-4 h-4" />
                                                Editar
                                            </motion.button>
                                            <motion.button
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => setShowDeleteConfirm(product.id)}
                                                className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded font-semibold flex items-center justify-center gap-2 transition-colors"
                                            >
                                                <TrashIcon className="w-4 h-4" />
                                                Eliminar
                                            </motion.button>
                                        </div>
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
        </AdminLayout>
    );
};

export default Dashboard;
