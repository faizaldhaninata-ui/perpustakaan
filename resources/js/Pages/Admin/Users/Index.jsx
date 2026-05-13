import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

const currentLocale = () => window.LOCALE || document.documentElement.lang || 'id';
const t = (en, id) => currentLocale() === 'id' ? id : en;

export default function UsersIndex({ users }) {
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member', phone: '', address: '' });

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(form).forEach(k => formData.append(k, form[k]));
        router.post('/admin/users', formData, { forceFormData: true, onSuccess: () => { setShowForm(false); setForm({ name: '', email: '', password: '', role: 'member', phone: '', address: '' }); }, onError: (e) => alert('Gagal: ' + JSON.stringify(e)) });
    };

    const handleDelete = (userId) => {
        if (confirm(t('Are you sure?', 'Yakin hapus?'))) {
            const formData = new FormData(); formData.append('_method', 'DELETE');
            router.post(`/admin/users/${userId}`, formData, { forceFormData: true, onSuccess: () => alert(t('User deleted', 'Pengguna dihapus')), onError: (e) => alert('Gagal: ' + JSON.stringify(e)) });
        }
    };

    return (
        <AdminLayout>
            <Head title={t('Users', 'Pengguna')} />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">{t('Users Management', 'Manajemen Pengguna')}</h1>
                <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">{t('+ Add User', '+ Tambah Pengguna')}</button>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h2 className="text-xl font-bold mb-4">{t('Add User', 'Tambah Pengguna')}</h2>
                        <form onSubmit={submit} className="space-y-3">
                            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border rounded px-3 py-2" placeholder={t('Name', 'Nama')} required />
                            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full border rounded px-3 py-2" placeholder={t('Email', 'Email')} required />
                            <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full border rounded px-3 py-2" placeholder={t('Password', 'Kata Sandi')} required />
                            <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className="w-full border rounded px-3 py-2"><option value="member">{t('Member', 'Anggota')}</option><option value="admin">Admin</option></select>
                            <div className="flex justify-end space-x-2">
                                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">{t('Cancel', 'Batal')}</button>
                                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{t('Save', 'Simpan')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Name', 'Nama')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Email', 'Email')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Role', 'Peran')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Member ID', 'ID Anggota')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Actions', 'Aksi')}</th></tr></thead>
                    <tbody className="divide-y divide-gray-200">
                        {users.data?.map(user => (
                            <tr key={user.id}>
                                <td className="px-4 py-3 font-medium">{user.name}</td>
                                <td className="px-4 py-3 text-gray-600">{user.email}</td>
                                <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs text-white ${user.role === 'admin' ? 'bg-purple-500' : 'bg-green-500'}`}>{user.role === 'admin' ? 'Admin' : t('Member', 'Anggota')}</span></td>
                                <td className="px-4 py-3 text-sm">{user.member_id}</td>
                                <td className="px-4 py-3"><button onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-800">{t('Delete', 'Hapus')}</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}