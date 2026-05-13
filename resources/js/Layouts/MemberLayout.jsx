import { Link, usePage } from '@inertiajs/react';
import LanguageSwitcher from '@/Components/LanguageSwitcher';

export default function MemberLayout({ children }) {
    const { props } = usePage();
    const authUser = props?.auth?.user || null;
    const user = authUser || { name: 'Member', role: 'member' };
    const flash = props?.flash || {};
    const currentRoute = route().current();
    const currentLocale = window.LOCALE || document.documentElement.lang || 'id';

    const t = (en, id) => currentLocale === 'id' ? id : en;

    const navItems = [
        { name: t('Dashboard', 'Dasbor'), href: route('member.dashboard'), active: currentRoute === 'member.dashboard' },
        { name: t('Catalog', 'Katalog'), href: route('member.catalog.index'), active: currentRoute?.startsWith('member.catalog') },
        { name: t('History', 'Riwayat'), href: route('member.borrowing.history'), active: currentRoute === 'member.borrowing.history' },
        { name: t('Profile', 'Profil'), href: route('member.profile.edit'), active: currentRoute === 'member.profile.edit' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-blue-700 text-white p-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link href={route('member.dashboard')} className="text-xl font-bold">
                        📚 {t('Library', 'Perpustakaan')}
                    </Link>
                    <div className="flex space-x-4 items-center">
                        {navItems.map(item => (
                            <Link key={item.href} href={item.href} className={`hover:text-blue-200 ${item.active ? 'font-bold underline' : ''}`}>
                                {item.name}
                            </Link>
                        ))}
                        <span className="text-blue-300">|</span>
                        <LanguageSwitcher />
                        <div className="text-right text-sm">
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-blue-200 text-xs">{t('Member', 'Anggota')}</p>
                        </div>
                        <Link href={route('logout')} method="post" as="button" className="text-red-300 hover:text-red-100 ml-2">
                            🚪 {t('Logout', 'Keluar')}
                        </Link>
                    </div>
                </div>
            </nav>
            <main className="max-w-7xl mx-auto p-6">
                {flash.success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">{flash.success}</div>}
                {flash.error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{flash.error}</div>}
                {children}
            </main>
        </div>
    );
}