import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function CatalogShow({ book }) {
    const { post, processing } = useForm();

    const borrow = () => {
        if (confirm('Pinjam buku ini?')) {
            post(route('member.borrowing.store', book.id));
        }
    };

    return (
        <MemberLayout>
            <Head title={book.title} />
            <Link href={route('member.catalog.index')} className="text-blue-600 mb-4 inline-block">← Back to Catalog</Link>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
                <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-80">
                    {book.cover ? <img src={`/storage/${book.cover}`} alt={book.title} className="max-h-full" /> : <span className="text-6xl">📚</span>}
                </div>
                <div className="md:col-span-2 bg-white rounded-lg shadow p-6">
                    <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
                    <p className="text-lg text-gray-600 mb-1">by {book.author}</p>
                    <p className="text-sm text-gray-400 mb-4">ISBN: {book.isbn} | Category: {book.category?.name}</p>
                    
                    <div className="mb-4">
                        <span className={`text-sm px-3 py-1 rounded ${book.available_stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {book.available_stock > 0 ? `${book.available_stock} available` : 'Currently unavailable'}
                        </span>
                    </div>

                    {book.description && <p className="text-gray-700 mb-6">{book.description}</p>}

                    {book.publisher && <p className="text-sm text-gray-500">Publisher: {book.publisher}</p>}
                    {book.publish_year && <p className="text-sm text-gray-500">Year: {book.publish_year}</p>}

                    <button onClick={borrow} disabled={processing || book.available_stock === 0} className={`mt-6 px-6 py-3 rounded text-white font-bold ${book.available_stock > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}>
                        {book.available_stock > 0 ? '📖 Borrow This Book' : 'Unavailable'}
                    </button>
                </div>
            </div>
        </MemberLayout>
    );
}