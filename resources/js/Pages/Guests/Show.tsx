import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Edit, Mail, Phone, MapPin, Calendar, CreditCard, History } from 'lucide-react';

interface Props {
    guest: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
        phone: string;
        identity_type: string;
        identity_number: string;
        nationality: string;
        date_of_birth: string;
        bookings?: any[];
    };
}

export default function Show({ guest }: Props) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('guests.index')}
                            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </Link>
                        <h2 className="font-semibold text-xl text-white leading-tight">
                            Profil du Client
                        </h2>
                    </div>
                    <Link
                        href={route('guests.edit', guest.id)}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
                    >
                        <Edit size={16} />
                        Modifier
                    </Link>
                </div>
            }
        >
            <Head title={`Client : ${guest.first_name} ${guest.last_name}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Profile Card */}
                        <div className="md:col-span-1">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sticky top-24">
                                <div className="flex flex-col items-center text-center">
                                    <div className="w-24 h-24 bg-indigo-600/30 rounded-full flex items-center justify-center text-indigo-400 text-3xl font-bold mb-4">
                                        {guest.first_name[0]}{guest.last_name[0]}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-1">
                                        {guest.first_name} {guest.last_name}
                                    </h3>
                                    <p className="text-white/40 text-sm mb-6 flex items-center gap-2">
                                        <MapPin size={14} />
                                        {guest.nationality || 'Nationalité non spécifiée'}
                                    </p>

                                    <div className="w-full space-y-4 text-left">
                                        <div className="flex items-center gap-3 text-white/70">
                                            <div className="p-2 bg-white/5 rounded-lg text-indigo-400">
                                                <Mail size={16} />
                                            </div>
                                            <div className="text-sm">
                                                <p className="text-white/30 text-xs">Email</p>
                                                <p>{guest.email || 'N/A'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-white/70">
                                            <div className="p-2 bg-white/5 rounded-lg text-indigo-400">
                                                <Phone size={16} />
                                            </div>
                                            <div className="text-sm">
                                                <p className="text-white/30 text-xs">Téléphone</p>
                                                <p>{guest.phone}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-white/70">
                                            <div className="p-2 bg-white/5 rounded-lg text-indigo-400">
                                                <CreditCard size={16} />
                                            </div>
                                            <div className="text-sm">
                                                <p className="text-white/30 text-xs">{guest.identity_type.toUpperCase()}</p>
                                                <p>{guest.identity_number}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-white/70">
                                            <div className="p-2 bg-white/5 rounded-lg text-indigo-400">
                                                <Calendar size={16} />
                                            </div>
                                            <div className="text-sm">
                                                <p className="text-white/30 text-xs">Date de Naissance</p>
                                                <p>{guest.date_of_birth || 'Non renseignée'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Booking History */}
                        <div className="md:col-span-2 space-y-6">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                    <History className="text-indigo-400" />
                                    Historique des Réservations
                                </h4>

                                {guest.bookings && guest.bookings.length > 0 ? (
                                    <div className="space-y-4">
                                        {guest.bookings.map((booking) => (
                                            <Link
                                                key={booking.id}
                                                href={route('bookings.show', booking.id)}
                                                className="block p-4 rounded-xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all hover:bg-white/[0.07]"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-white font-medium">#{booking.booking_number}</p>
                                                        <p className="text-white/40 text-xs">
                                                            {new Date(booking.check_in_date).toLocaleDateString()} - {new Date(booking.check_out_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${booking.status === 'confirmed' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                                                                booking.status === 'checked_in' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                                                    'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                                                            }`}>
                                                            {booking.status}
                                                        </span>
                                                        <p className="text-indigo-400 font-bold mt-1">
                                                            {booking.total_amount} $
                                                        </p>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-white/30 border border-dashed border-white/10 rounded-xl">
                                        Aucune réservation trouvée pour ce client.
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
