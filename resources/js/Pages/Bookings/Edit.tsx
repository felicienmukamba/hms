import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Calendar, AlertCircle } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

interface Props {
    booking: {
        id: number;
        booking_number: string;
        check_in_date: string;
        check_out_date: string;
        number_of_guests: number;
        total_amount: number;
        status: string;
        room_id: number;
    };
    rooms: { id: number; room_number: string; room_type: { name: string } }[];
}

export default function Edit({ booking, rooms }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        check_in_date: booking.check_in_date,
        check_out_date: booking.check_out_date,
        number_of_guests: booking.number_of_guests.toString(),
        total_amount: booking.total_amount.toString(),
        status: booking.status,
        room_id: booking.room_id,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('bookings.update', booking.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('bookings.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <Calendar className="text-rose-400" />
                        Modifier Réservation #{booking.booking_number}
                    </h2>
                </div>
            }
        >
            <Head title={`Modifier Réservation ${booking.booking_number}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-8">
                            {/* Status and Stay */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-3">
                                        <AlertCircle size={20} className="text-amber-400" />
                                        <div className="text-sm">
                                            <p className="text-white font-bold">Attention</p>
                                            <p className="text-white/60">Modifier les dates peut affecter la disponibilité d'autres réservations.</p>
                                        </div>
                                    </div>

                                    <div>
                                        <InputLabel htmlFor="status" value="Statut de la Réservation" className="text-white/70" />
                                        <select
                                            id="status"
                                            className="mt-1 block w-full bg-slate-900 border-white/10 text-white rounded-xl"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                        >
                                            <option value="confirmed">Confirmé</option>
                                            <option value="checked_in">Checked In</option>
                                            <option value="checked_out">Checked Out</option>
                                            <option value="cancelled">Annulé</option>
                                        </select>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel value="Arrivée" className="text-white/70" />
                                            <TextInput
                                                type="date"
                                                className="mt-1 block w-full bg-white/5 border-white/10 text-white"
                                                value={data.check_in_date}
                                                onChange={(e) => setData('check_in_date', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <InputLabel value="Départ" className="text-white/70" />
                                            <TextInput
                                                type="date"
                                                className="mt-1 block w-full bg-white/5 border-white/10 text-white"
                                                value={data.check_out_date}
                                                onChange={(e) => setData('check_out_date', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <InputLabel value="Chambre" className="text-white/70" />
                                        <select
                                            className="mt-1 block w-full bg-slate-900 border-white/10 text-white rounded-xl"
                                            value={data.room_id}
                                            onChange={(e) => setData('room_id', parseInt(e.target.value))}
                                        >
                                            {rooms.map(room => (
                                                <option key={room.id} value={room.id}>#{room.room_number} - {room.room_type.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel value="Nombre de Personnes" className="text-white/70" />
                                        <TextInput
                                            type="number"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white"
                                            value={data.number_of_guests}
                                            onChange={(e) => setData('number_of_guests', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <InputLabel value="Montant Total ($)" className="text-white/70" />
                                        <TextInput
                                            type="number"
                                            className="mt-1 block w-full bg-slate-800 text-emerald-400 font-black text-xl"
                                            value={data.total_amount}
                                            onChange={(e) => setData('total_amount', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-12 border-t border-white/10 pt-8">
                                <Link
                                    href={route('bookings.index')}
                                    className="mr-6 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-rose-600 hover:bg-rose-700 h-14 px-10 rounded-2xl" disabled={processing}>
                                    <Save size={20} className="mr-2" />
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
