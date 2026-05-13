import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ activeBorrowings, historyCount }) {
    return (
        <MemberLayout>
            <Head title="Dashboard" />
            <h1 className="text-3xl font-bold mb-6">My Dashboard</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <h2 className="text-xl font-bold mb-4">Active Borrowings ({activeBorrowings?.length || 0}/3)</h2>
                    {activeBorrowings?.length === 0 ? (
                        <p className="text-gray-500">No active borrowings. <Link href={route('member.catalog.index')} className="text-blue-600">Browse catalog</Link></p>
                    ) : (
                        <div className="space-y-3">
                            {activeBorrowings.map(b => (
                                <div key={b.id} className={`bg-white p-4 rounded-lg shadow border-l-4 ${b.is_overdue ? 'border-red-500' : b.status === 'pending' ? 'border-yellow-500' : 'border-blue-500'}`}>
                                    <h3 className="font-bold">{b.book_title}</h3>
                                    <p className="text-sm text-gray-600">Due: {b.due_date}</p>
                                    {b.is_overdue && <p className="text-red-600 text-sm font-bold mt-1">⚠️ Overdue! Fine: Rp {b.fine_amount?.toLocaleString()}</p>}
                                    <span className={`text-xs px-2 py-1 rounded text-white mt-2 inline-block ${b.status === 'borrowed' ? 'bg-blue-500' : b.status === 'overdue' ? 'bg-red-500' : 'bg-yellow-500'}`}>{b.status}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="bg-white p-6 rounded-lg shadow h-fit">
                    <h3 className="font-bold text-lg mb-4">Quick Info</h3>
                    <p className="text-gray-600 mb-2">📚 Total History: <strong>{historyCount}</strong></p>
                    <p className="text-gray-600 mb-2">📖 Max Borrow: <strong>3 books</strong></p>
                    <p className="text-gray-600">⏱️ Duration: <strong>7 days</strong></p>
                    <Link href={route('member.catalog.index')} className="block mt-4 text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Browse Catalog</Link>
                </div>
            </div>
        </MemberLayout>
    );
}