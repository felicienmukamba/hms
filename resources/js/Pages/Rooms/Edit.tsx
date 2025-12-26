import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Home } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

interface Props {
    room: {
        id: number;
        room_number: string;
        room_type_id: number;
        floor: string;
        notes: string;
        status: string;
    };
    roomTypes: { id: number; name: string }[];
}

export default function Edit({ room, roomTypes }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        room_number: room.room_number,
        room_type_id: room.room_type_id,
        floor: room.floor || '',
        notes: room.notes || '',
        status: room.status,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('rooms.update', room.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('rooms.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <Home className="text-emerald-400" />
                        Modifier Chambre {room.room_number}
                    </h2>
                </div>
            }
        >
            <Head title={`Modifier Chambre ${room.room_number}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="room_number" value="Numéro de Chambre" className="text-white/70" />
                                    <TextInput
                                        id="room_number"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500"
                                        value={data.room_number}
                                        onChange={(e) => setData('room_number', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.room_number} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="room_type_id" value="Type de Chambre" className="text-white/70" />
                                    <select
                                        id="room_type_id"
                                        className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500 rounded-md shadow-sm"
                                        value={data.room_type_id}
                                        onChange={(e) => setData('room_type_id', e.target.value as any)}
                                        required
                                    >
                                        <option value="">Sélectionner un type</option>
                                        {roomTypes.map((type) => (
                                            <option key={type.id} value={type.id}>{type.name}</option>
                                        ))}
                                    </select>
                                    <InputError message={errors.room_type_id} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="floor" value="Étage" className="text-white/70" />
                                    <TextInput
                                        id="floor"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500"
                                        value={data.floor}
                                        onChange={(e) => setData('floor', e.target.value)}
                                    />
                                    <InputError message={errors.floor} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="status" value="Statut" className="text-white/70" />
                                    <select
                                        id="status"
                                        className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500 rounded-md shadow-sm"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        required
                                    >
                                        <option value="available">Disponible</option>
                                        <option value="occupied">Occupé</option>
                                        <option value="maintenance">Maintenance</option>
                                        <option value="cleaning">En Nettoyage</option>
                                    </select>
                                    <InputError message={errors.status} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="notes" value="Notes / Description" className="text-white/70" />
                                <textarea
                                    id="notes"
                                    className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500 rounded-md shadow-sm"
                                    rows={4}
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                />
                                <InputError message={errors.notes} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t border-white/10 pt-6">
                                <Link
                                    href={route('rooms.index')}
                                    className="mr-4 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-emerald-600 hover:bg-emerald-700 h-11 px-8" disabled={processing}>
                                    <Save size={18} className="mr-2" />
                                    Mettre à jour
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
