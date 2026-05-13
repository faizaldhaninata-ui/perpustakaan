import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

const currentLocale = () => window.LOCALE || document.documentElement.lang || 'id';
const t = (en, id) => currentLocale() === 'id' ? id : en;

export default function CirculationIndex({ borrowings, stats }) {
    const translateStatus = (status) => {
        if (currentLocale() === 'id') {
            const map = { borrowed: 'Dipinjam', overdue: 'Terlambat', returned: 'Dikembalikan', pending: 'Tertunda' };
            return map[status] || status;
        }
        return status;
    };

    return (
        <AdminLayout>
            <Head title={t('Circulation', 'Sirkulasi')} />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">{t('Circulation', 'Sirkulasi')}</h1>
                <Link href={route('admin.circulation.borrow')} className="bg-blue-600 text-white px-4 py-2 rounded">{t('+ New Borrowing', '+ Peminjaman Baru')}</Link>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-500 text-white p-4 rounded"><p className="text-sm">{t('Active', 'Aktif')}</p><p className="text-2xl font-bold">{stats.totalActive}</p></div>
                <div className="bg-green-500 text-white p-4 rounded"><p className="text-sm">{t('Today', 'Hari Ini')}</p><p className="text-2xl font-bold">{stats.totalToday}</p></div>
                <div className="bg-red-500 text-white p-4 rounded"><p className="text-sm">{t('Overdue', 'Terlambat')}</p><p className="text-2xl font-bold">{stats.totalOverdue}</p></div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">ID</th><th className="px-4 py-3 text-left">{t('Member', 'Anggota')}</th><th className="px-4 py-3 text-left">{t('Book', 'Buku')}</th><th className="px-4 py-3 text-left">{t('Borrow', 'Pinjam')}</th><th className="px-4 py-3 text-left">{t('Due', 'Jatuh Tempo')}</th><th className="px-4 py-3 text-left">{t('Status', 'Status')}</th><th className="px-4 py-3 text-left">{t('Fine', 'Denda')}</th><th className="px-4 py-3 text-left">{t('Actions', 'Aksi')}</th></tr></thead>
                    <tbody className="divide-y">
                        {borrowings.data?.map(b => (
                            <tr key={b.id}>
                                <td className="px-4 py-3">#{b.id}</td>
                                <td className="px-4 py-3">{b.user?.name}</td>
                                <td className="px-4 py-3">{b.book?.title}</td>
                                <td className="px-4 py-3">{new Date(b.borrow_date).toLocaleDateString('id-ID')}</td>
                                <td className="px-4 py-3">{new Date(b.due_date).toLocaleDateString('id-ID')}</td>
                                <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs text-white ${b.status === 'borrowed' ? 'bg-blue-500' : b.status === 'overdue' ? 'bg-red-500' : b.status === 'returned' ? 'bg-green-500' : 'bg-gray-500'}`}>{translateStatus(b.status)}</span></td>
                                <td className="px-4 py-3">Rp {b.fine_amount?.toLocaleString()}</td>
                                <td className="px-4 py-3 space-x-1">
                                    {(b.status === 'borrowed' || b.status === 'overdue') && (
                                        <>
                                            <Link href={route('admin.circulation.return', b.id)} method="post" as="button" className="text-green-600 text-xs">{t('Return', 'Kembalikan')}</Link>
                                            <Link href={route('admin.circulation.extend', b.id)} method="post" as="button" className="text-blue-600 text-xs ml-1">{t('Extend', 'Perpanjang')}</Link>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}