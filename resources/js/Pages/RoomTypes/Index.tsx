import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Bed, Plus, MoreVertical, Wifi, Monitor, Wind, Trash2, Edit2, Users, DollarSign } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface RoomType {
    id: number;
    name: string;
    description: string;
    capacity: number;
    base_price: string;
    amenities: string[];
    rooms_count: number;
}

export default function RoomTypeIndex({ auth, roomTypes }: PageProps<{ roomTypes: RoomType[] }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRoomType, setEditingRoomType] = useState<RoomType | null>(null);

    const { data, setData, post, patch, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        name: '',
        description: '',
        capacity: 2,
        base_price: '0',
        amenities: [] as string[],
    });

    const openCreateModal = () => {
        reset();
        clearErrors();
        setEditingRoomType(null);
        setIsModalOpen(true);
    };

    const openEditModal = (roomType: RoomType) => {
        setEditingRoomType(roomType);
        setData({
            name: roomType.name,
            description: roomType.description || '',
            capacity: roomType.capacity,
            base_price: roomType.base_price,
            amenities: roomType.amenities || [],
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingRoomType) {
            patch(route('room-types.update', editingRoomType.id), {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post(route('room-types.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const deleteRoomType = (id: number) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce type de chambre ?')) {
            destroy(route('room-types.destroy', id));
        }
    };

    const toggleAmenity = (amenity: string) => {
        const current = [...data.amenities];
        const index = current.indexOf(amenity);
        if (index > -1) {
            current.splice(index, 1);
        } else {
            current.push(amenity);
        }
        setData('amenities', current);
    };

    const availableAmenities = ['WiFi', 'TV', 'Climatisation', 'Mini-bar', 'Balcon', 'Coffre-fort'];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2">Catégories de Chambres</h1>
                        <p className="text-muted-foreground font-medium italic">
                            Définissez les configurations, capacités et tarifs de base pour vos différents types de chambres.
                        </p>
                    </div>
                    <Link
                        href={route('room-types.create')}
                        className="inline-flex items-center px-8 py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 shadow-xl shadow-emerald-500/10 transition-all active:scale-95 whitespace-nowrap"
                    >
                        <Plus size={20} className="mr-2" />
                        Nouveau Type
                    </Link>
                </div>
            }
        >
            <Head title="Types de Chambres" />

            <div className="max-w-7xl mx-auto">

                {/* Grid of Room Types */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roomTypes.map((type: any) => (
                        <div key={type.id} className="bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
                                    <Bed size={32} />
                                </div>
                                <div className="flex gap-2">
                                    <Link
                                        href={route('room-types.edit', type.id)}
                                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                                    >
                                        <Edit2 size={18} />
                                    </Link>
                                    <button
                                        onClick={() => deleteRoomType(type.id)}
                                        className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">{type.name}</h3>
                            <p className="text-sm text-gray-500 mb-6 line-clamp-2">{type.description}</p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">
                                    {type.rooms_count || 0} Chambres
                                </span>
                                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
                                    Capacité: {type.capacity}
                                </span>
                                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">
                                    ${type.base_price}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {roomTypes.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                        <Bed size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900">Aucune catégorie</h3>
                        <p className="text-gray-500">Commencez par définir vos types de chambres.</p>
                    </div>
                )}
            </div>
            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="2xl">
                <form onSubmit={submit} className="p-8">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">
                        {editingRoomType ? 'Modifier la Catégorie' : 'Nouvelle Catégorie'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <InputLabel htmlFor="name" value="Nom de la catégorie (ex: Suite Royale)" />
                            <TextInput
                                id="name"
                                className="mt-1 block w-full"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="capacity" value="Capacité (pers.)" />
                            <TextInput
                                id="capacity"
                                type="number"
                                className="mt-1 block w-full"
                                value={data.capacity}
                                onChange={(e) => setData('capacity', parseInt(e.target.value))}
                                required
                            />
                            <InputError message={errors.capacity} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="base_price" value="Tarif de base ($)" />
                            <TextInput
                                id="base_price"
                                type="number"
                                step="0.01"
                                className="mt-1 block w-full"
                                value={data.base_price}
                                onChange={(e) => setData('base_price', e.target.value)}
                                required
                            />
                            <InputError message={errors.base_price} className="mt-2" />
                        </div>

                        <div className="md:col-span-2">
                            <InputLabel htmlFor="description" value="Description" />
                            <textarea
                                id="description"
                                className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={3}
                            />
                            <InputError message={errors.description} className="mt-2" />
                        </div>

                        <div className="md:col-span-2">
                            <InputLabel value="Équipements" />
                            <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-3">
                                {availableAmenities.map((amenity) => (
                                    <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                            checked={data.amenities.includes(amenity)}
                                            onChange={() => toggleAmenity(amenity)}
                                        />
                                        <span className="text-sm text-gray-600 group-hover:text-indigo-600 transition-colors">{amenity}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setIsModalOpen(false)}>
                            Annuler
                        </SecondaryButton>
                        <PrimaryButton disabled={processing}>
                            {editingRoomType ? 'Mettre à jour' : 'Créer la Catégorie'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
