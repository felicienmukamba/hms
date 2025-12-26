import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { User, Plus, Search, MapPin, LayoutGrid, List as ListIcon, Trash2, Edit2, History, CheckCircle2, Clock, AlertTriangle, DoorOpen, Timer, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface Room {
    id: number;
    room_number: string;
    room_type_id: number;
    status: 'available' | 'occupied' | 'maintenance' | 'cleaning';
    floor: string;
    notes: string;
    room_type: {
        id: number;
        name: string;
        base_price: string;
    };
}

interface RoomType {
    id: number;
    name: string;
}

export default function RoomIndex({ auth, rooms, roomTypes }: PageProps<{ rooms: { data: Room[], links: any }, roomTypes: RoomType[] }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [editingRoom, setEditingRoom] = useState<Room | null>(null);

    const { data, setData, post, patch, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        room_number: '',
        room_type_id: roomTypes[0]?.id || 0,
        floor: '',
        status: 'available' as 'available' | 'occupied' | 'maintenance' | 'cleaning',
        notes: '',
    });

    const openCreateModal = () => {
        reset();
        clearErrors();
        setEditingRoom(null);
        setIsModalOpen(true);
    };

    const openEditModal = (room: Room) => {
        setEditingRoom(room);
        setData({
            room_number: room.room_number,
            room_type_id: room.room_type_id,
            floor: room.floor || '',
            status: room.status,
            notes: room.notes || '',
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingRoom) {
            patch(route('rooms.update', editingRoom.id), {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post(route('rooms.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const deleteRoom = (id: number) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette chambre ?')) {
            destroy(route('rooms.destroy', id));
        }
    };

    const statusConfig = {
        available: { color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2, label: 'Disponible' },
        occupied: { color: 'text-rose-600', bg: 'bg-rose-50', icon: DoorOpen, label: 'Occupée' },
        maintenance: { color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertCircle, label: 'Maintenance' },
        cleaning: { color: 'text-blue-600', bg: 'bg-blue-50', icon: Timer, label: 'Nettoyage' },
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2">Inventaire des Chambres</h1>
                        <p className="text-muted-foreground font-medium italic">Gérez l'état et l'attribution de vos unités d'hébergement.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex bg-card p-1 rounded-xl border border-border shadow-sm">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={cn("p-2 rounded-lg transition-all", viewMode === 'grid' ? "bg-primary/10 text-primary shadow-inner" : "text-muted-foreground hover:text-foreground")}
                            >
                                <LayoutGrid size={20} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={cn("p-2 rounded-lg transition-all", viewMode === 'list' ? "bg-primary/10 text-primary shadow-inner" : "text-muted-foreground hover:text-foreground")}
                            >
                                <ListIcon size={20} />
                            </button>
                        </div>
                        <Link
                            href={route('rooms.create')}
                            className="inline-flex items-center px-8 py-4 bg-gray-900 text-white font-black rounded-2xl hover:bg-black shadow-xl transition-all active:scale-95 whitespace-nowrap dark:bg-primary dark:hover:bg-primary/80"
                        >
                            <Plus size={20} className="mr-2" />
                            Ajouter une Chambre
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Chambres" />

            <div className="max-w-7xl mx-auto">

                {/* Grid View */}
                {viewMode === 'grid' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {rooms.data.map((room) => {
                            const Config = statusConfig[room.status];
                            return (
                                <div key={room.id} className="group relative bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                    <div className={cn("h-3 w-full", Config.bg.replace('50', '500'))} />
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <Link href={route('rooms.show', room.id)} className="text-3xl font-black text-gray-900 hover:text-indigo-600 transition-colors">#{room.room_number}</Link>
                                            <div className={cn("p-2 rounded-xl", Config.bg, Config.color)}>
                                                <Config.icon size={20} />
                                            </div>
                                        </div>

                                        <p className="text-xs uppercase font-bold text-gray-400 tracking-widest mb-1">{room.room_type.name}</p>
                                        <p className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-1">
                                            <MapPin size={14} className="text-gray-300" />
                                            Étage {room.floor || 'N/A'}
                                        </p>

                                        <div className="flex gap-2">
                                            <Link
                                                href={route('rooms.show', room.id)}
                                                className="flex-1 py-3 text-xs font-bold bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-all text-center"
                                            >
                                                Voir
                                            </Link>
                                            <Link
                                                href={route('rooms.edit', room.id)}
                                                className="px-3 py-3 text-gray-400 hover:text-indigo-600 bg-gray-50 hover:bg-indigo-50 rounded-xl transition-all"
                                            >
                                                <Edit2 size={16} />
                                            </Link>
                                            <button
                                                onClick={() => deleteRoom(room.id)}
                                                className="px-3 py-3 text-rose-300 hover:text-rose-600 bg-gray-50 hover:bg-rose-50 rounded-xl transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* List View */}
                {viewMode === 'list' && (
                    <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Chambre</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Type</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Étage</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400">Statut</th>
                                    <th className="px-8 py-6 text-xs font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {rooms.data.map((room) => {
                                    const Config = statusConfig[room.status];
                                    return (
                                        <tr key={room.id} className="hover:bg-gray-50/50 transition-colors group">
                                            <td className="px-8 py-6">
                                                <span className="text-xl font-bold text-gray-900">#{room.room_number}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="font-semibold text-gray-600">{room.room_type.name}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-gray-500">{room.floor || '—'}</span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase", Config.bg, Config.color)}>
                                                    <Config.icon size={14} />
                                                    {Config.label}
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Link href={route('rooms.show', room.id)} className="p-2 text-gray-400 hover:text-indigo-600"><Plus size={18} /></Link>
                                                    <Link href={route('rooms.edit', room.id)} className="p-2 text-gray-400 hover:text-indigo-600"><Edit2 size={18} /></Link>
                                                    <button onClick={() => deleteRoom(room.id)} className="p-2 text-gray-400 hover:text-rose-600"><Trash2 size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create/Edit Modal */}
            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="2xl">
                <form onSubmit={submit} className="p-8">
                    <h2 className="text-2xl font-black mb-8 text-gray-900">
                        {editingRoom ? `Modifier Chambre #${editingRoom.room_number}` : 'Ajouter une Unité'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <InputLabel htmlFor="room_number" value="Numéro de Chambre" />
                            <TextInput
                                id="room_number"
                                className="mt-1 block w-full"
                                value={data.room_number}
                                onChange={(e) => setData('room_number', e.target.value)}
                                required
                            />
                            <InputError message={errors.room_number} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="room_type_id" value="Type de Chambre" />
                            <select
                                id="room_type_id"
                                className="mt-1 block w-full border-gray-100 focus:border-indigo-500 focus:ring-indigo-500 rounded-2xl shadow-sm text-sm p-3 bg-gray-50"
                                value={data.room_type_id}
                                onChange={(e) => setData('room_type_id', parseInt(e.target.value))}
                                required
                            >
                                {roomTypes.map((type) => (
                                    <option key={type.id} value={type.id}>{type.name}</option>
                                ))}
                            </select>
                            <InputError message={errors.room_type_id} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="floor" value="Étage" />
                            <TextInput
                                id="floor"
                                className="mt-1 block w-full"
                                value={data.floor}
                                onChange={(e) => setData('floor', e.target.value)}
                            />
                        </div>

                        <div>
                            <InputLabel htmlFor="status" value="Statut Initial" />
                            <select
                                id="status"
                                className="mt-1 block w-full border-gray-100 focus:border-indigo-500 focus:ring-indigo-500 rounded-2xl shadow-sm text-sm p-3 bg-gray-50"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value as any)}
                                required
                            >
                                <option value="available">Disponible</option>
                                <option value="occupied">Occupée</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="cleaning">Nettoyage</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <InputLabel htmlFor="notes" value="Notes internes" />
                            <textarea
                                id="notes"
                                className="mt-1 block w-full border-gray-100 focus:border-indigo-500 focus:ring-indigo-500 rounded-2xl shadow-sm bg-gray-50 text-sm"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="mt-10 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setIsModalOpen(false)} className="rounded-xl">
                            Annuler
                        </SecondaryButton>
                        <PrimaryButton disabled={processing} className="rounded-xl px-8">
                            {editingRoom ? 'Appliquer les changements' : 'Enregistrer la Chambre'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
