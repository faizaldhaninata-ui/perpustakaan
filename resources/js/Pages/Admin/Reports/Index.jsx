import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

const currentLocale = () => window.LOCALE || document.documentElement.lang || 'id';
const t = (en, id) => currentLocale() === 'id' ? id : en;

export default function ReportsIndex({ borrowings, summary }) {
    return (
        <AdminLayout>
            <Head title={t('Reports', 'Laporan')} />
            <h1 className="text-3xl font-bold mb-6">{t('Reports', 'Laporan')}</h1>

            <div className="flex space-x-4 mb-6">
                <a href={route('admin.reports.export-pdf')} className="bg-red-600 text-white px-4 py-2 rounded">📄 {t('Export PDF', 'Ekspor PDF')}</a>
                <a href={route('admin.reports.export-excel')} className="bg-green-600 text-white px-4 py-2 rounded">📊 {t('Export Excel', 'Ekspor Excel')}</a>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded shadow"><p className="text-sm text-gray-500">{t('Total', 'Total')}</p><p className="text-2xl font-bold">{summary?.totalBorrowings}</p></div>
                <div className="bg-white p-4 rounded shadow"><p className="text-sm text-gray-500">{t('Returned', 'Dikembalikan')}</p><p className="text-2xl font-bold">{summary?.totalReturned}</p></div>
                <div className="bg-white p-4 rounded shadow"><p className="text-sm text-gray-500">{t('Total Fines', 'Total Denda')}</p><p className="text-2xl font-bold">Rp {summary?.totalFines?.toLocaleString()}</p></div>
                <div className="bg-white p-4 rounded shadow"><p className="text-sm text-gray-500">{t('Collections', 'Koleksi')}</p><p className="text-2xl font-bold">{summary?.collections}</p></div>
            </div>
        </AdminLayout>
    );
}