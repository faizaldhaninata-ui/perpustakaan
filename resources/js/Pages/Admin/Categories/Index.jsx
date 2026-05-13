import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

const currentLocale = () => window.LOCALE || document.documentElement.lang || 'id';
const t = (en, id) => currentLocale() === 'id' ? id : en;

export default function CategoriesIndex({ categories }) {
    const [showForm, setShowForm] = useState(false);
    const [editCatId, setEditCatId] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [name, setName] = useState('');

    const openCreate = () => { setName(''); setEditMode(false); setEditCatId(null); setShowForm(true); };
    const openEdit = (cat) => { setName(cat.name); setEditCatId(cat.id); setEditMode(true); setShowForm(true); };

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData(); formData.append('name', name);
        if (editMode && editCatId) { formData.append('_method', 'PUT'); router.post(`/admin/categories/${editCatId}`, formData, { forceFormData: true, onSuccess: () => setShowForm(false), onError: (e) => alert('Gagal: ' + JSON.stringify(e)) }); }
        else { router.post('/admin/categories', formData, { forceFormData: true, onSuccess: () => setShowForm(false), onError: (e) => alert('Gagal: ' + JSON.stringify(e)) }); }
    };

    const handleDelete = (catId) => {
        if (confirm(t('Are you sure?', 'Yakin hapus?'))) {
            const formData = new FormData(); formData.append('_method', 'DELETE');
            router.post(`/admin/categories/${catId}`, formData, { forceFormData: true, onSuccess: () => alert(t('Category deleted', 'Kategori dihapus')), onError: (e) => alert('Gagal: ' + JSON.stringify(e)) });
        }
    };

    return (
        <AdminLayout>
            <Head title={t('Categories', 'Kategori')} />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">{t('Categories', 'Kategori')}</h1>
                <button onClick={openCreate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">{t('+ Add Category', '+ Tambah Kategori')}</button>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-96">
                        <h2 className="text-xl font-bold mb-4">{editMode ? t('Edit Category #', 'Edit Kategori #') + editCatId : t('Add Category', 'Tambah Kategori')}</h2>
                        <form onSubmit={submit}>
                            <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full border rounded px-3 py-2 mb-4" placeholder={t('Category name', 'Nama Kategori')} required />
                            <div className="flex justify-end space-x-2">
                                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">{t('Cancel', 'Batal')}</button>
                                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editMode ? t('Update', 'Perbarui') : t('Save', 'Simpan')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Name', 'Nama')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Books', 'Buku')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Actions', 'Aksi')}</th></tr></thead>
                    <tbody className="divide-y divide-gray-200">
                        {categories.map(cat => (
                            <tr key={cat.id}>
                                <td className="px-4 py-3 font-medium">{cat.name}</td>
                                <td className="px-4 py-3 text-gray-600">{cat.books_count}</td>
                                <td className="px-4 py-3">
                                    <button onClick={() => openEdit(cat)} className="text-blue-600 hover:text-blue-800 mr-3">{t('Edit', 'Edit')}</button>
                                    <button onClick={() => handleDelete(cat.id)} className="text-red-600 hover:text-red-800">{t('Delete', 'Hapus')}</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}