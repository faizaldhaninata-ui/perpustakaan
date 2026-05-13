import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

const currentLocale = () => window.LOCALE || document.documentElement.lang || 'id';
const t = (en, id) => currentLocale() === 'id' ? id : en;

export default function BooksIndex({ books, categories, filters }) {
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [editBookId, setEditBookId] = useState(null);

    const [form, setForm] = useState({
        title: '', author: '', isbn: '', category_id: '', stock: 1,
        description: '', publish_year: '', publisher: '', cover: null,
    });

    const resetForm = () => {
        setForm({ title: '', author: '', isbn: '', category_id: '', stock: 1, description: '', publish_year: '', publisher: '', cover: null });
    };

    const openCreate = () => { resetForm(); setEditMode(false); setEditBookId(null); setShowForm(true); };
    
    const openEdit = (book) => {
        setForm({ title: book.title, author: book.author, isbn: book.isbn, category_id: book.category_id || '', stock: book.stock, description: book.description || '', publish_year: book.publish_year || '', publisher: book.publisher || '', cover: null });
        setEditBookId(book.id); setEditMode(true); setShowForm(true);
    };

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.keys(form).forEach(key => { if (form[key] !== null && form[key] !== undefined && key !== 'cover') { formData.append(key, form[key]); } });
        if (form.cover) { formData.append('cover', form.cover); }
        if (editMode && editBookId) { formData.append('_method', 'PUT'); router.post(`/admin/books/${editBookId}`, formData, { forceFormData: true, onSuccess: () => { setShowForm(false); resetForm(); }, onError: (e) => alert('Gagal: ' + JSON.stringify(e)) }); }
        else { router.post('/admin/books', formData, { forceFormData: true, onSuccess: () => { setShowForm(false); resetForm(); }, onError: (e) => alert('Gagal: ' + JSON.stringify(e)) }); }
    };

    const handleDelete = (bookId) => {
        if (confirm(t('Are you sure?', 'Yakin hapus?'))) {
            const formData = new FormData(); formData.append('_method', 'DELETE');
            router.post(`/admin/books/${bookId}`, formData, { forceFormData: true, onSuccess: () => alert(t('Book deleted', 'Buku dihapus')), onError: (e) => alert('Gagal: ' + JSON.stringify(e)) });
        }
    };

    return (
        <AdminLayout>
            <Head title={t('Books', 'Buku')} />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">{t('Books Management', 'Manajemen Buku')}</h1>
                <button onClick={openCreate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">{t('+ Add Book', '+ Tambah Buku')}</button>
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">{editMode ? t('Edit Book #', 'Edit Buku #') + editBookId : t('Add Book', 'Tambah Buku')}</h2>
                        <form onSubmit={submit} className="space-y-4">
                            <div><label className="block text-sm font-medium mb-1">{t('Title', 'Judul')} *</label><input type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full border rounded px-3 py-2" required /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium mb-1">{t('Author', 'Penulis')} *</label><input type="text" value={form.author} onChange={e => setForm({...form, author: e.target.value})} className="w-full border rounded px-3 py-2" required /></div>
                                <div><label className="block text-sm font-medium mb-1">ISBN *</label><input type="text" value={form.isbn} onChange={e => setForm({...form, isbn: e.target.value})} className="w-full border rounded px-3 py-2" required /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium mb-1">{t('Category', 'Kategori')}</label><select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} className="w-full border rounded px-3 py-2"><option value="">{t('Select', 'Pilih')}</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
                                <div><label className="block text-sm font-medium mb-1">{t('Stock', 'Stok')} *</label><input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full border rounded px-3 py-2" min="1" required /></div>
                            </div>
                            <div><label className="block text-sm font-medium mb-1">{t('Cover', 'Sampul')}</label><input type="file" onChange={e => setForm({...form, cover: e.target.files[0]})} className="w-full" /></div>
                            <div><label className="block text-sm font-medium mb-1">{t('Description', 'Deskripsi')}</label><textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full border rounded px-3 py-2" rows="3"></textarea></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium mb-1">{t('Publish Year', 'Tahun Terbit')}</label><input type="number" value={form.publish_year} onChange={e => setForm({...form, publish_year: e.target.value})} className="w-full border rounded px-3 py-2" /></div>
                                <div><label className="block text-sm font-medium mb-1">{t('Publisher', 'Penerbit')}</label><input type="text" value={form.publisher} onChange={e => setForm({...form, publisher: e.target.value})} className="w-full border rounded px-3 py-2" /></div>
                            </div>
                            <div className="flex justify-end space-x-2 pt-4">
                                <button type="button" onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-4 py-2 rounded">{t('Cancel', 'Batal')}</button>
                                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editMode ? t('Update', 'Perbarui') : t('Save', 'Simpan')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Title', 'Judul')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Author', 'Penulis')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">ISBN</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Stock', 'Stok')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Category', 'Kategori')}</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">{t('Actions', 'Aksi')}</th></tr></thead>
                    <tbody className="divide-y divide-gray-200">
                        {books.data?.map(book => (
                            <tr key={book.id}>
                                <td className="px-4 py-3 font-medium">{book.title}</td>
                                <td className="px-4 py-3 text-gray-600">{book.author}</td>
                                <td className="px-4 py-3 text-gray-500 text-sm">{book.isbn}</td>
                                <td className="px-4 py-3">{book.stock}</td>
                                <td className="px-4 py-3 text-sm">{book.category?.name}</td>
                                <td className="px-4 py-3">
                                    <button onClick={() => openEdit(book)} className="text-blue-600 hover:text-blue-800 mr-3">{t('Edit', 'Edit')}</button>
                                    <button onClick={() => handleDelete(book.id)} className="text-red-600 hover:text-red-800">{t('Delete', 'Hapus')}</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}