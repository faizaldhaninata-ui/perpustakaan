import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link } from '@inertiajs/react';

export default function CatalogIndex({ books, categories }) {
    return (
        <MemberLayout>
            <Head title="Catalog" />
            <h1 className="text-3xl font-bold mb-6">Book Catalog</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {books.data?.map(book => (
                    <div key={book.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
                        <div className="h-48 bg-gray-200 flex items-center justify-center">
                            {book.cover ? (
                                <img src={`/storage/${book.cover}`} alt={book.title} className="h-full w-full object-cover" />
                            ) : (
                                <span className="text-4xl">📚</span>
                            )}
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-lg truncate">{book.title}</h3>
                            <p className="text-gray-600 text-sm">{book.author}</p>
                            <p className="text-xs text-gray-400">{book.category?.name}</p>
                            <div className="flex justify-between items-center mt-3">
                                <span className={`text-xs px-2 py-1 rounded ${book.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {book.stock > 0 ? `${book.stock} available` : 'Unavailable'}
                                </span>
                                <Link href={route('member.catalog.show', book.id)} className="text-blue-600 text-sm">Detail →</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </MemberLayout>
    );
}