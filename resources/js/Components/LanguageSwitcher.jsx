import { router } from '@inertiajs/react';

export default function LanguageSwitcher() {
    const currentLocale = window.LOCALE || document.documentElement.lang || 'id';

    const switchTo = (locale) => {
        window.LOCALE = locale;
        window.location.href = '/language/switch/' + locale;
    };

    return (
        <div className="flex items-center space-x-1">
            <button
                onClick={() => switchTo('id')}
                className={`px-2 py-1 text-xs rounded font-bold ${currentLocale === 'id' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
                🇮🇩 ID
            </button>
            <button
                onClick={() => switchTo('en')}
                className={`px-2 py-1 text-xs rounded font-bold ${currentLocale === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
                🇬🇧 EN
            </button>
        </div>
    );
}