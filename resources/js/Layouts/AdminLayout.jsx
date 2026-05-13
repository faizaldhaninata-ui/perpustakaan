import { Link, usePage } from '@inertiajs/react';
import LanguageSwitcher from '@/Components/LanguageSwitcher';

export default function AdminLayout({ children }) {
    const { props } = usePage();
    const authUser = props?.auth?.user || null;
    const user = authUser || { name: 'Admin Pustakawan', role: 'admin' };
    const currentRoute = route().current();
    const currentLocale = window.LOCALE || document.documentElement.lang || 'id';

    const t = (en, id) => currentLocale === 'id' ? id : en;

    const menuItems = [
        { name: t('Dashboard', 'Dasbor'), icon: '📊', href: route('admin.dashboard'), active: currentRoute === 'admin.dashboard' },
        { name: t('Books', 'Buku'), icon: '📚', href: route('admin.books.index'), active: currentRoute?.startsWith('admin.books') },
        { name: t('Categories', 'Kategori'), icon: '📁', href: route('admin.categories.index'), active: currentRoute?.startsWith('admin.categories') },
        { name: t('Circulation', 'Sirkulasi'), icon: '🔄', href: route('admin.circulation.index'), active: currentRoute?.startsWith('admin.circulation') },
        { name: t('Users', 'Pengguna'), icon: '👥', href: route('admin.users.index'), active: currentRoute?.startsWith('admin.users') },
        { name: t('Reports', 'Laporan'), icon: '📋', href: route('admin.reports.index'), active: currentRoute?.startsWith('admin.reports') },
        { name: t('Settings', 'Pengaturan'), icon: '⚙️', href: route('admin.settings.index'), active: currentRoute?.startsWith('admin.settings') },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            <div className="w-64 bg-gray-900 text-white p-5 min-h-screen">
                <h1 className="text-xl font-bold mb-8">📚 {t('Library', 'Perpustakaan')}</h1>
                <nav>
                    <ul className="space-y-2">
                        {menuItems.map(item => (
                            <li key={item.href}>
                                <Link href={item.href} className={`block py-2 px-3 rounded ${item.active ? 'bg-blue-600' : 'hover:bg-gray-700'}`}>
                                    {item.icon} {item.name}
                                </Link>
                            </li>
                        ))}
                        <li className="pt-4 mt-4 border-t border-gray-700">
                            <Link href={route('logout')} method="post" as="button" className="w-full text-left text-red-400 py-2 px-3 hover:bg-red-700 rounded">
                                🚪 {t('Logout', 'Keluar')}
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>

            <div className="flex-1 p-10">
                <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-lg shadow">
                    <h2 className="text-2xl font-bold text-gray-800">{t('Admin Panel', 'Panel Admin')}</h2>
                    <div className="flex items-center space-x-4">
                        <LanguageSwitcher />
                        <div className="text-right">
                            <p className="text-gray-800 font-semibold">{t('Welcome', 'Selamat datang')}, {user.name}</p>
                            <p className="text-xs text-gray-500">{t('Role', 'Peran')}: {user.role === 'admin' ? t('Administrator', 'Administrator') : t('Member', 'Anggota')}</p>
                        </div>
                    </div>
                </div>
                {children}
            </div>
        </div>
    );
}