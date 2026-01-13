import { Link } from '@inertiajs/react';

export default function Sidebar({ user }) {
    return (
        <div className="bg-gradient-to-b from-blue-50 to-white p-4 rounded-lg shadow">
            <div className="flex items-center gap-4">
                <div>
                    {user.profile_photo ? (
                        <img src={`/storage/${user.profile_photo}`} alt="Profile" className="h-12 w-12 object-cover rounded-full" />
                    ) : (
                        <div className="h-12 w-12 bg-gray-200 rounded-full" />
                    )}
                </div>
                <div>
                    <div className="font-semibold text-blue-800">{user?.name ?? 'Usuario'}</div>
                    <div className="text-sm text-blue-600">{user?.email ?? ''}</div>
                </div>
            </div>

            <nav className="mt-6 space-y-2">
                <Link href={route('client.dashboard')} className="block text-sm text-blue-700 hover:text-blue-900">Dashboard</Link>
                <Link href={route('profile.edit')} className="block text-sm text-blue-700 hover:text-blue-900">Profile</Link>
                <Link href={route('client.cart.index')} className="block text-sm text-blue-700 hover:text-blue-900">Cart</Link>
                {user?.role === 'admin' && (
                    <Link href={route('admin.products.index')} className="block text-sm text-blue-700 hover:text-blue-900">Manage Products</Link>
                )}
            </nav>
        </div>
    );
}
