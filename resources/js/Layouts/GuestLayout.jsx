import { Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import LanguageSwitcher from '@/Components/LanguageSwitcher';

export default function GuestLayout({ children }) {
    const currentLocale = window.LOCALE || document.documentElement.lang || 'id';

    const t = (en, id) => currentLocale === 'id' ? id : en;

    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-100">
            <div className="w-full sm:max-w-md px-6 mb-4 flex justify-end">
                <LanguageSwitcher />
            </div>

            <div className="w-full sm:max-w-md mt-6 px-6 py-4 bg-white shadow-md overflow-hidden sm:rounded-lg">
                <div className="flex justify-center mb-4">
                    <Link href="/">
                        <ApplicationLogo className="w-20 h-20 fill-current text-gray-500" />
                    </Link>
                </div>

                <div className="text-center mb-4">
                    <h1 className="text-xl font-bold text-gray-800">{t('Library', 'Perpustakaan')}</h1>
                </div>

                {children}
            </div>
        </div>
    );
}