import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link } from '@inertiajs/react';

export default function History({ borrowings }) {
    return (
        <MemberLayout>
            <Head title="Borrowing History" />
            <h1 className="text-3xl font-bold mb-6">Borrowing History</h1>

            {borrowings?.length === 0 ? (
                <p className="text-gray-500">No borrowing history yet.</p>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50"><tr><th className="px-4 py-3 text-left">Book</th><th className="px-4 py-3 text-left">Borrow Date</th><th className="px-4 py-3 text-left">Due Date</th><th className="px-4 py-3 text-left">Return Date</th><th className="px-4 py-3 text-left">Status</th><th className="px-4 py-3 text-left">Fine</th></tr></thead>
                        <tbody className="divide-y">
                            {borrowings.map(b => (
                                <tr key={b.id}>
                                    <td className="px-4 py-3 font-medium">{b.book_title}</td>
                                    <td className="px-4 py-3">{b.borrow_date}</td>
                                    <td className="px-4 py-3">{b.due_date}</td>
                                    <td className="px-4 py-3">{b.return_date || '-'}</td>
                                    <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs text-white ${b.status === 'returned' ? 'bg-green-500' : b.status === 'borrowed' ? 'bg-blue-500' : 'bg-red-500'}`}>{b.status}</span></td>
                                    <td className="px-4 py-3">Rp {b.fine_amount?.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </MemberLayout>
    );
}