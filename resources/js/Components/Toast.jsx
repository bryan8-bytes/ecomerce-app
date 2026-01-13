import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const bgColor = {
        success: 'bg-green-50 dark:bg-green-900',
        error: 'bg-red-50 dark:bg-red-900',
        info: 'bg-blue-50 dark:bg-blue-900',
        warning: 'bg-yellow-50 dark:bg-yellow-900',
    }[type];

    const borderColor = {
        success: 'border-green-200 dark:border-green-700',
        error: 'border-red-200 dark:border-red-700',
        info: 'border-blue-200 dark:border-blue-700',
        warning: 'border-yellow-200 dark:border-yellow-700',
    }[type];

    const textColor = {
        success: 'text-green-800 dark:text-green-100',
        error: 'text-red-800 dark:text-red-100',
        info: 'text-blue-800 dark:text-blue-100',
        warning: 'text-yellow-800 dark:text-yellow-100',
    }[type];

    const IconComponent = {
        success: CheckCircleIcon,
        error: XCircleIcon,
        info: InformationCircleIcon,
        warning: ExclamationTriangleIcon,
    }[type];

    return (
        <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -20, scale: 0.95 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${bgColor} ${borderColor} ${textColor} shadow-lg`}
        >
            <IconComponent className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium flex-1">{message}</span>
            <button
                onClick={() => {
                    setIsVisible(false);
                    setTimeout(onClose, 300);
                }}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 ml-2"
            >
                <XMarkIcon className="w-4 h-4" />
            </button>
        </motion.div>
    );
};

export const ToastContainer = ({ toasts, removeToast }) => {
    return (
        <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        message={toast.message}
                        type={toast.type}
                        duration={toast.duration}
                        onClose={() => removeToast(toast.id)}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export const useToast = () => {
    const [toasts, setToasts] = React.useState([]);

    const addToast = (message, type = 'info', duration = 3000) => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prev) => [...prev, { id, message, type, duration }]);
        return id;
    };

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    };

    return { toasts, addToast, removeToast };
};
