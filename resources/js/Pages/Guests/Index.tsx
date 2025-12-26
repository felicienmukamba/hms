import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { User, Plus, Search, Mail, Phone, Globe, Calendar, Trash2, Edit2, MoreVertical, CreditCard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface Guest {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    identity_type: string;
    identity_number: string;
    nationality: string;
    date_of_birth: string;
}

export default function GuestIndex({ auth, guests, filters }: PageProps<{ guests: { data: Guest[], links: any, current_page: number, last_page: number }, filters: { search?: string } }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
    const [search, setSearch] = useState(filters.search || '');

    const { data, setData, post, patch, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        identity_type: 'passport',
        identity_number: '',
        nationality: '',
        date_of_birth: '',
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                router.get(route('guests.index'), { search }, { preserveState: true, replace: true });
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    const openCreateModal = () => {
        reset();
        clearErrors();
        setEditingGuest(null);
        setIsModalOpen(true);
    };

    const openEditModal = (guest: Guest) => {
        setEditingGuest(guest);
        setData({
            first_name: guest.first_name,
            last_name: guest.last_name,
            email: guest.email || '',
            phone: guest.phone,
            identity_type: guest.identity_type,
            identity_number: guest.identity_number,
            nationality: guest.nationality || '',
            date_of_birth: guest.date_of_birth || '',
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingGuest) {
            patch(route('guests.update', editingGuest.id), {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post(route('guests.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const deleteGuest = (id: number) => {
        if (confirm('Supprimer définitivement ce client ?')) {
            destroy(route('guests.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2">Répertoire Voyageurs</h1>
                        <p className="text-muted-foreground font-medium italic">Gérez les profils et l'historique de vos clients avec précision.</p>
                    </div>

                    <Link
                        href={route('guests.create')}
                        className="inline-flex items-center px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 shadow-xl shadow-emerald-500/10 transition-all active:scale-95"
                    >
                        <Plus size={24} className="mr-2" />
                        Nouveau Client
                    </Link>
                </div>
            }
        >
            <Head title="Clients" />

            <div className="max-w-7xl mx-auto">

                {/* Search Bar */}
                <div className="mb-8 relative max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Rechercher par nom, email ou téléphone..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Guests Table */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/5 border-b border-white/10">
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-white/40">Voyageur</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-white/40">Contact Info</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-white/40">Identité</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-white/40 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {guests.data.map((guest) => (
                                    <tr key={guest.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-black text-xl">
                                                    {guest.first_name[0]}{guest.last_name[0]}
                                                </div>
                                                <div>
                                                    <Link
                                                        href={route('guests.show', guest.id)}
                                                        className="text-lg font-bold text-white hover:text-emerald-400 transition-colors"
                                                    >
                                                        {guest.first_name} {guest.last_name}
                                                    </Link>
                                                    <p className="text-white/30 text-xs font-medium">#{guest.id.toString().padStart(4, '0')}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-white/70 text-sm">
                                                    <Mail size={14} className="text-white/20" /> {guest.email || '—'}
                                                </div>
                                                <div className="flex items-center gap-2 text-white/70 text-sm">
                                                    <Phone size={14} className="text-white/20" /> {guest.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                                                <span className="text-[10px] font-black uppercase text-white/40 tracking-tighter">{guest.identity_type.replace('_', ' ')}</span>
                                                <span className="text-sm font-mono font-bold text-white/70">{guest.identity_number}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={route('guests.show', guest.id)}
                                                    className="p-3 text-white/40 hover:text-emerald-400 hover:bg-white/5 rounded-xl transition-all"
                                                >
                                                    <Search size={18} />
                                                </Link>
                                                <Link
                                                    href={route('guests.edit', guest.id)}
                                                    className="p-3 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                                                >
                                                    <Edit2 size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => deleteGuest(guest.id)}
                                                    className="p-3 text-white/20 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Placeholder */}
                    {guests.last_page > 1 && (
                        <div className="px-8 py-6 bg-gray-50/50 flex justify-between items-center">
                            <span className="text-sm text-gray-500 font-medium">Page {guests.current_page} sur {guests.last_page}</span>
                            <div className="flex gap-2">
                                {/* Simple pagination buttons could go here */}
                            </div>
                        </div>
                    )}
                </div>

                {guests.data.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                        <User size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">Aucun client trouvé</h3>
                        <p className="text-gray-500">Essayez d'ajuster votre recherche ou créez un nouveau client.</p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout >
    );
}
