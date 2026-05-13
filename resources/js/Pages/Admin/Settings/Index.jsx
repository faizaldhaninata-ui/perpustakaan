import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function SettingsIndex({ settings }) {
    const [finePerDay, setFinePerDay] = useState(settings.fine_per_day || '2000');
    const [maxBorrowDays, setMaxBorrowDays] = useState(settings.max_borrow_days || '7');
    const [maxBooks, setMaxBooks] = useState(settings.max_books || '3');

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('fine_per_day', finePerDay);
        formData.append('max_borrow_days', maxBorrowDays);
        formData.append('max_books', maxBooks);

        router.post('/admin/settings', formData, {
            forceFormData: true,
            onSuccess: () => alert('Pengaturan berhasil disimpan'),
            onError: (e) => alert('Gagal: ' + JSON.stringify(e))
        });
    };

    return (
        <AdminLayout>
            <Head title="Settings" />
            <h1 className="text-3xl font-bold mb-6">⚙️ Pengaturan Sistem</h1>

            <div className="bg-white rounded-lg shadow p-6 max-w-xl">
                <form onSubmit={submit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            💰 Denda Keterlambatan (per hari)
                        </label>
                        <div className="flex items-center">
                            <span className="bg-gray-200 px-3 py-2 rounded-l text-gray-600">Rp</span>
                            <input
                                type="number"
                                value={finePerDay}
                                onChange={e => setFinePerDay(e.target.value)}
                                className="w-full border rounded-r px-3 py-2"
                                min="0"
                                required
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Denda dikenakan per hari keterlambatan</p>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            📅 Maksimal Hari Peminjaman
                        </label>
                        <input
                            type="number"
                            value={maxBorrowDays}
                            onChange={e => setMaxBorrowDays(e.target.value)}
                            className="w-full border rounded px-3 py-2"
                            min="1"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">Lama maksimal peminjaman buku</p>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                            📚 Maksimal Buku Dipinjam
                        </label>
                        <input
                            type="number"
                            value={maxBooks}
                            onChange={e => setMaxBooks(e.target.value)}
                            className="w-full border rounded px-3 py-2"
                            min="1"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">Jumlah maksimal buku yang bisa dipinjam member</p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded">
                        <h3 className="font-bold text-blue-800 mb-2">📋 Informasi Denda</h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Denda saat ini: <strong>Rp {parseInt(finePerDay).toLocaleString()}</strong> / hari</li>
                            <li>• Contoh: Telat 3 hari = Rp {(parseInt(finePerDay) * 3).toLocaleString()}</li>
                            <li>• Contoh: Telat 7 hari = Rp {(parseInt(finePerDay) * 7).toLocaleString()}</li>
                            <li>• Contoh: Telat 14 hari = Rp {(parseInt(finePerDay) * 14).toLocaleString()}</li>
                        </ul>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700">
                        💾 Simpan Pengaturan
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
}