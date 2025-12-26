import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Edit, Home, Layers, Info, History, Calendar } from 'lucide-react';

interface Props {
    room: {
        id: number;
        room_number: string;
        floor: string;
        notes: string;
        status: string;
        room_type: {
            name: string;
            capacity: number;
            base_price: number;
        };
        bookings?: any[];
    };
}

export default function Show({ room }: Props) {
    const statusStyles = {
        available: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        occupied: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
        maintenance: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        cleaning: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('rooms.index')}
                            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </Link>
                        <h2 className="font-semibold text-xl text-white leading-tight">
                            Détails de la Chambre
                        </h2>
                    </div>
                    <Link
                        href={route('rooms.edit', room.id)}
                        className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-all"
                    >
                        <Edit size={16} />
                        Modifier
                    </Link>
                </div>
            }
        >
            <Head title={`Chambre ${room.room_number}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Info Card */}
                        <div className="md:col-span-1">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sticky top-24">
                                <div className="text-center mb-8">
                                    <div className="w-20 h-20 bg-emerald-600/30 rounded-2xl flex items-center justify-center text-emerald-400 text-3xl font-bold mx-auto mb-4">
                                        {room.room_number}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{room.room_type.name}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${statusStyles[room.status as keyof typeof statusStyles]}`}>
                                        {room.status}
                                    </span>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-white/40 flex items-center gap-2"><Layers size={14} /> Étage</span>
                                        <span className="text-white font-medium">{room.floor || 'RDC'}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-white/40">Capacité</span>
                                        <span className="text-white font-medium">{room.room_type.capacity} personnes</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-white/40">Tarif Base</span>
                                        <span className="text-emerald-400 font-bold">{room.room_type.base_price} $ / nuit</span>
                                    </div>
                                </div>

                                {room.notes && (
                                    <div className="mt-8 pt-6 border-t border-white/10">
                                        <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-3 flex items-center gap-2">
                                            <Info size={12} /> Notes
                                        </h4>
                                        <p className="text-white/60 text-sm italic">"{room.notes}"</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Recent Activity / Bookings */}
                        <div className="md:col-span-2 space-y-6">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                    <History className="text-emerald-400" />
                                    Historique des Occupations
                                </h4>

                                {room.bookings && room.bookings.length > 0 ? (
                                    <div className="space-y-4">
                                        {room.bookings.map((booking) => (
                                            <div
                                                key={booking.id}
                                                className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                                                        <Calendar size={18} />
                                                    </div>
                                                    <div>
                                                        <Link href={route('guests.show', booking.client.id)} className="text-white font-medium hover:text-emerald-400">
                                                            {booking.client.first_name} {booking.client.last_name}
                                                        </Link>
                                                        <p className="text-white/30 text-xs">
                                                            {new Date(booking.check_in_date).toLocaleDateString()} - {new Date(booking.check_out_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <Link
                                                    href={route('bookings.show', booking.id)}
                                                    className="text-emerald-400 text-sm hover:underline"
                                                >
                                                    Voir Réservation
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-white/30 border border-dashed border-white/10 rounded-xl">
                                        Aucun historique de réservation disponible.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
