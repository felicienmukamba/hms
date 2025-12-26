import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Edit, Calendar, MapPin, User, DollarSign, Clock, FileText, CheckCircle2 } from 'lucide-react';

interface Props {
    booking: {
        id: number;
        booking_number: string;
        check_in_date: string;
        check_out_date: string;
        number_of_guests: number;
        total_amount: number;
        status: string;
        client: {
            id: number;
            first_name?: string;
            last_name?: string;
            company_name?: string;
        };
        room: {
            room_number: string;
            room_type: { name: string };
        };
    };
}

export default function Show({ booking }: Props) {
    const statusStyles = {
        confirmed: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
        checked_in: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        checked_out: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
        cancelled: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    };

    const clientName = booking.client
        ? (booking.client.company_name || `${booking.client.first_name} ${booking.client.last_name}`)
        : 'Client non identifié';

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('bookings.index')}
                            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </Link>
                        <h2 className="font-semibold text-xl text-white leading-tight">
                            Réservation #{booking.booking_number}
                        </h2>
                    </div>
                    <Link
                        href={route('bookings.edit', booking.id)}
                        className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg transition-all"
                    >
                        <Edit size={16} />
                        Modifier
                    </Link>
                </div>
            }
        >
            <Head title={`Réservation ${booking.booking_number}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    {/* Status Banner */}
                    <div className={`p-6 rounded-[2rem] border-2 flex items-center justify-between ${statusStyles[booking.status as keyof typeof statusStyles]}`}>
                        <div className="flex items-center gap-4">
                            <CheckCircle2 size={32} />
                            <div>
                                <p className="font-black text-xl uppercase tracking-widest">{booking.status.replace('_', ' ')}</p>
                                <p className="text-sm opacity-60">Enregistré le {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-bold uppercase tracking-tighter opacity-50">Référence</p>
                            <p className="font-mono font-bold">{booking.booking_number}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Guest & Room Details */}
                        <div className="md:col-span-2 space-y-8">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10">
                                <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-4">
                                    <FileText className="text-rose-400" />
                                    Détails du Séjour
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                                    <div className="space-y-6">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-white/5 rounded-2xl text-rose-400"><User size={24} /></div>
                                            <div>
                                                <p className="text-white/30 text-xs font-black uppercase tracking-widest mb-1">Client</p>
                                                <p className="text-white text-xl font-bold">{clientName}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-white/5 rounded-2xl text-rose-400"><MapPin size={24} /></div>
                                            <div>
                                                <p className="text-white/30 text-xs font-black uppercase tracking-widest mb-1">Chambre</p>
                                                <p className="text-white text-xl font-bold">#{booking.room.room_number}</p>
                                                <p className="text-white/50 text-sm">{booking.room.room_type.name}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6 text-right sm:text-left">
                                        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                                            <div className="p-3 bg-white/5 rounded-2xl text-rose-400 self-end sm:self-start"><Calendar size={24} /></div>
                                            <div>
                                                <p className="text-white/30 text-xs font-black uppercase tracking-widest mb-1">Dates</p>
                                                <p className="text-white text-lg font-bold">{new Date(booking.check_in_date).toLocaleDateString()} — {new Date(booking.check_out_date).toLocaleDateString()}</p>
                                                <p className="text-rose-400 text-sm font-bold flex items-center gap-1 justify-end sm:justify-start">
                                                    <Clock size={14} /> {Math.ceil((new Date(booking.check_out_date).getTime() - new Date(booking.check_in_date).getTime()) / (1000 * 3600 * 24))} nuits
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                                            <div className="p-3 bg-white/5 rounded-2xl text-emerald-400 self-end sm:self-start"><DollarSign size={24} /></div>
                                            <div>
                                                <p className="text-white/30 text-xs font-black uppercase tracking-widest mb-1">Facturation</p>
                                                <p className="text-emerald-400 text-3xl font-black">${booking.total_amount.toLocaleString()}</p>
                                                <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mt-1">Payé via Règlement direct</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity Sidebar */}
                        <div className="md:col-span-1">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 sticky top-24">
                                <h4 className="text-sm font-black text-white/40 uppercase tracking-[0.2em] mb-8">Journal d'Audit</h4>
                                <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/5">
                                    <div className="relative pl-10">
                                        <div className="absolute left-1.5 top-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-slate-900"></div>
                                        <p className="text-white text-sm font-bold">Réservation Créée</p>
                                        <p className="text-white/30 text-xs mt-1">Par l'administrateur système</p>
                                    </div>
                                    <div className="relative pl-10 opacity-30">
                                        <div className="absolute left-2 top-1.5 w-2 h-2 bg-white/20 rounded-full border-2 border-slate-900"></div>
                                        <p className="text-white text-sm font-bold">Email de Confirmation</p>
                                        <p className="text-white/30 text-xs mt-1">En attente d'envoi</p>
                                    </div>
                                </div>

                                <div className="mt-12 pt-8 border-t border-white/5">
                                    <button className="w-full py-4 text-xs font-black text-white/50 uppercase tracking-widest hover:text-white transition-colors">
                                        Générer Facture PDF
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
