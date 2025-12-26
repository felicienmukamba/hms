import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Calendar, User, Building2, CreditCard } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { useState, useEffect } from 'react';

interface Props {
    rooms: { id: number; room_number: string; room_type: { name: string; base_price: number } }[];
    guests: { id: number; first_name: string; last_name: string }[];
    partners: { id: number; company_name: string }[];
}

export default function Create({ rooms, guests, partners }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        client_type: 'guest',
        client_id: '',
        room_id: '',
        check_in_date: '',
        check_out_date: '',
        number_of_guests: '1',
        total_amount: '0',
    });

    const [selectedRoom, setSelectedRoom] = useState<any>(null);

    useEffect(() => {
        if (data.room_id) {
            const room = rooms.find(r => r.id === parseInt(data.room_id));
            setSelectedRoom(room);

            // Auto-calculate total if dates are set
            if (data.check_in_date && data.check_out_date && room) {
                const start = new Date(data.check_in_date);
                const end = new Date(data.check_out_date);
                const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
                if (nights > 0) {
                    setData('total_amount', (nights * room.room_type.base_price).toString());
                }
            }
        }
    }, [data.room_id, data.check_in_date, data.check_out_date]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('bookings.store'));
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
                        Nouvelle Réservation
                    </h2>
                </div>
            }
        >
            <Head title="Réserver une Chambre" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-8">
                            {/* Client Selection */}
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-6">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    <User size={18} className="text-rose-400" />
                                    Informations Client
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <InputLabel value="Type de Client" className="text-white/70" />
                                        <div className="flex gap-4 mt-2">
                                            <button
                                                type="button"
                                                onClick={() => setData('client_type', 'guest')}
                                                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${data.client_type === 'guest' ? 'border-rose-500 bg-rose-500/10 text-white' : 'border-white/5 bg-white/5 text-white/40'}`}
                                            >
                                                <User size={16} /> Individuel
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setData('client_type', 'corporate')}
                                                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${data.client_type === 'corporate' ? 'border-indigo-500 bg-indigo-500/10 text-white' : 'border-white/5 bg-white/5 text-white/40'}`}
                                            >
                                                <Building2 size={16} /> Corporate
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="client_id" value={data.client_type === 'guest' ? "Sélectionner Voyageur" : "Sélectionner Partenaire"} className="text-white/70" />
                                        <select
                                            id="client_id"
                                            className="mt-2 block w-full bg-slate-900 border-white/10 text-white focus:border-rose-500 focus:ring-rose-500 rounded-xl"
                                            value={data.client_id}
                                            onChange={(e) => setData('client_id', e.target.value)}
                                            required
                                        >
                                            <option value="">-- Choisir --</option>
                                            {data.client_type === 'guest'
                                                ? guests.map(g => <option key={g.id} value={g.id}>{g.first_name} {g.last_name}</option>)
                                                : partners.map(p => <option key={p.id} value={p.id}>{p.company_name}</option>)
                                            }
                                        </select>
                                        <InputError message={errors.client_id} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            {/* Stay Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-6">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        <Calendar size={18} className="text-rose-400" />
                                        Dates du Séjour
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <InputLabel htmlFor="check_in_date" value="Arrivée" className="text-white/70" />
                                            <TextInput
                                                id="check_in_date"
                                                type="date"
                                                className="mt-1 block w-full bg-white/5 border-white/10 text-white"
                                                value={data.check_in_date}
                                                onChange={(e) => setData('check_in_date', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <InputLabel htmlFor="check_out_date" value="Départ" className="text-white/70" />
                                            <TextInput
                                                id="check_out_date"
                                                type="date"
                                                className="mt-1 block w-full bg-white/5 border-white/10 text-white"
                                                value={data.check_out_date}
                                                onChange={(e) => setData('check_out_date', e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="number_of_guests" value="Nombre de Personnes" className="text-white/70" />
                                        <TextInput
                                            id="number_of_guests"
                                            type="number"
                                            min="1"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white"
                                            value={data.number_of_guests}
                                            onChange={(e) => setData('number_of_guests', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                        <CreditCard size={18} className="text-emerald-400" />
                                        Calcul du Prix
                                    </h3>
                                    <div>
                                        <InputLabel htmlFor="room_id" value="Chambre à Attribuer" className="text-white/70" />
                                        <select
                                            id="room_id"
                                            className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-rose-500 focus:ring-rose-500 rounded-xl"
                                            value={data.room_id}
                                            onChange={(e) => setData('room_id', e.target.value)}
                                            required
                                        >
                                            <option value="">-- Sélectionner une chambre --</option>
                                            {rooms.map(room => (
                                                <option key={room.id} value={room.id}>#{room.room_number} - {room.room_type.name} ({room.room_type.base_price} $)</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="total_amount" value="Montant Total ($)" className="text-white/70" />
                                        <TextInput
                                            id="total_amount"
                                            type="number"
                                            className="mt-1 block w-full bg-slate-800 border-none text-emerald-400 text-2xl font-black"
                                            value={data.total_amount}
                                            onChange={(e) => setData('total_amount', e.target.value)}
                                            required
                                        />
                                        <InputError message={errors.total_amount} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-12 border-t border-white/10 pt-8">
                                <Link
                                    href={route('bookings.index')}
                                    className="mr-6 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Abandonner
                                </Link>
                                <PrimaryButton className="bg-rose-600 hover:bg-rose-700 h-14 px-10 rounded-2xl shadow-xl shadow-rose-900/20" disabled={processing}>
                                    <Save size={20} className="mr-2" />
                                    Confirmer la Réservation
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
