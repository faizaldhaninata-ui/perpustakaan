import MemberLayout from '@/Layouts/MemberLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Profile({ user }) {
    const { data, setData, patch, processing } = useForm({
        name: user.name, phone: user.phone || '', address: user.address || ''
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('member.profile.update'));
    };

    return (
        <MemberLayout>
            <Head title="Profile" />
            <h1 className="text-3xl font-bold mb-6">My Profile</h1>

            <div className="bg-white rounded-lg shadow p-6 max-w-xl">
                <div className="mb-4 pb-4 border-b">
                    <p className="text-sm text-gray-500">Member ID</p>
                    <p className="font-bold text-lg">{user.member_id}</p>
                </div>
                <div className="mb-4 pb-4 border-b">
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-bold">{user.email}</p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div><label className="block text-sm text-gray-500">Name</label><input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full border rounded px-3 py-2" required /></div>
                    <div><label className="block text-sm text-gray-500">Phone</label><input type="text" value={data.phone} onChange={e => setData('phone', e.target.value)} className="w-full border rounded px-3 py-2" /></div>
                    <div><label className="block text-sm text-gray-500">Address</label><textarea value={data.address} onChange={e => setData('address', e.target.value)} className="w-full border rounded px-3 py-2" rows="3" /></div>
                    <button type="submit" disabled={processing} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Update Profile</button>
                </form>
            </div>
        </MemberLayout>
    );
}