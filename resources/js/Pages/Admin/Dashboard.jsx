import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ stats }) {
    const currentLocale = window.LOCALE || document.documentElement.lang || 'id';
    const t = (en, id) => currentLocale === 'id' ? id : en;

    const translateStatus = (status) => {
        if (currentLocale === 'id') {
            const map = {
                borrowed: 'Dipinjam',
                overdue: 'Terlambat',
                returned: 'Dikembalikan',
                pending: 'Tertunda',
                cancelled: 'Dibatalkan',
            };
            return map[status] || status;
        }
        return status;
    };

    return (
        <AdminLayout>
            <Head title={t('Dashboard', 'Dasbor')} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title={t('Total Books', 'Total Buku')}
                    value={stats.totalBooks}
                    color="bg-blue-500"
                />
                <StatCard
                    title={t('Total Members', 'Total Anggota')}
                    value={stats.totalMembers}
                    color="bg-green-500"
                />
                <StatCard
                    title={t('Active Borrowings', 'Peminjaman Aktif')}
                    value={stats.activeBorrowings}
                    color="bg-orange-500"
                />
                <StatCard
                    title={t('Overdue', 'Terlambat')}
                    value={stats.overdueBooks}
                    color="bg-red-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="font-bold text-lg mb-4">
                        {t('Recent Borrowings', 'Peminjaman Terbaru')}
                    </h3>
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left border-b">
                                <th className="py-2">{t('User', 'Pengguna')}</th>
                                <th className="py-2">{t('Book', 'Buku')}</th>
                                <th className="py-2">{t('Status', 'Status')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.recentBorrowings?.map(b => (
                                <tr key={b.id} className="border-b">
                                    <td className="py-2">{b.user_name}</td>
                                    <td className="py-2">{b.book_title}</td>
                                    <td className="py-2">
                                        <span className={`px-2 py-1 rounded text-xs text-white ${
                                            b.status === 'borrowed' ? 'bg-blue-500' : 
                                            b.status === 'overdue' ? 'bg-red-500' : 
                                            b.status === 'returned' ? 'bg-green-500' : 'bg-gray-500'
                                        }`}>
                                            {translateStatus(b.status)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="font-bold text-lg mb-4">
                        {t('Summary', 'Ringkasan')}
                    </h3>
                    <div className="space-y-3">
                        <p>💰 {t('Total Fines:', 'Total Denda:')} <strong>Rp {stats.totalFines?.toLocaleString()}</strong></p>
                        <p>📅 {t('Returns Today:', 'Pengembalian Hari Ini:')} <strong>{stats.todayReturns}</strong></p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function StatCard({ title, value, color }) {
    return (
        <div className={`${color} text-white p-6 rounded-lg shadow`}>
            <h3 className="text-sm opacity-80">{title}</h3>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );
}