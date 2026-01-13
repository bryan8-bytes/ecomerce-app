import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import useDarkMode from '@/Hooks/useDarkMode';

export default function Guest({ children }) {
    const { isDark, toggle } = useDarkMode();

    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
            {/* Dark Mode Toggle */}
            <button
                onClick={toggle}
                className="absolute top-6 right-6 p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 transform hover:scale-110"
                title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
                {isDark ? (
                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zm5.657-9.193a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414l-.707-.707zm0 16.986a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd" />
                    </svg>
                ) : (
                    <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                )}
            </button>

            <div className="animate-fadeIn text-center">
                <Link href="/">
                    <ApplicationLogo className="w-20 h-20 text-white bg-gradient-to-br from-blue-600 to-blue-700 rounded-full p-2 inline-block shadow-lg" />
                </Link>
                <h2 className="mt-4 text-2xl font-extrabold text-blue-800 dark:text-blue-300">Bienvenido a Ecom</h2>
                <p className="mt-1 text-sm text-blue-600 dark:text-blue-400">Accede a tu cuenta para continuar</p>
            </div>

            <div className="w-full sm:max-w-lg mt-6 px-8 py-10 bg-white/95 dark:bg-gray-800/95 shadow-2xl overflow-hidden sm:rounded-3xl animate-slideIn border border-blue-100 dark:border-gray-700 hover:shadow-3xl transition-all duration-300 backdrop-blur-sm">
                {children}
            </div>
        </div>
    );
}
