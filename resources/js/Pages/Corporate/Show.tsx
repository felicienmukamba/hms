import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Edit, Building2, Mail, Phone, MapPin, DollarSign, Calendar, History, ShieldAlert } from 'lucide-react';

interface Props {
    partner: {
        id: number;
        company_name: string;
        tax_id: string;
        email: string;
        phone: string;
        billing_address: string;
        credit_limit: number;
        current_balance: number;
        billing_cycle: string;
        payment_terms_days: number;
        contact_person_name: string;
        status: string;
        bookings?: any[];
    };
}

export default function Show({ partner }: Props) {
    const statusStyles = {
        active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        suspended: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
        inactive: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('corporate-partners.index')}
                            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </Link>
                        <h2 className="font-semibold text-xl text-white leading-tight">
                            Profil Partenaire B2B
                        </h2>
                    </div>
                    <Link
                        href={route('corporate-partners.edit', partner.id)}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-all"
                    >
                        <Edit size={16} />
                        Modifier
                    </Link>
                </div>
            }
        >
            <Head title={`Partenaire : ${partner.company_name}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    {/* Header Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                            <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2">Encours Actuel</p>
                            <p className="text-2xl font-bold text-white">{partner.current_balance} $</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                            <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2">Limite de Crédit</p>
                            <p className="text-2xl font-bold text-white">{partner.credit_limit} $</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                            <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2">Cycle</p>
                            <p className="text-2xl font-bold text-indigo-400 capitalize">{partner.billing_cycle}</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                            <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2">Statut</p>
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${statusStyles[partner.status as keyof typeof statusStyles]}`}>
                                {partner.status}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Company Details */}
                        <div className="md:col-span-1 space-y-6">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sticky top-24">
                                <div className="flex flex-col items-center text-center mb-8">
                                    <div className="w-20 h-20 bg-indigo-600/30 rounded-2xl flex items-center justify-center text-indigo-400 text-3xl font-bold mb-4">
                                        <Building2 size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">{partner.company_name}</h3>
                                    <p className="text-white/40 text-sm italic">{partner.tax_id || 'Pas de numéro fiscal'}</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3 text-white/70">
                                        <MapPin size={18} className="text-indigo-400 shrink-0" />
                                        <div className="text-sm">
                                            <p className="text-white/30 text-xs">Adresse de Facturation</p>
                                            <p>{partner.billing_address}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-white/70">
                                        <Mail size={18} className="text-indigo-400 shrink-0" />
                                        <div className="text-sm">
                                            <p className="text-white/30 text-xs">Email Contact</p>
                                            <p>{partner.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-white/70">
                                        <Phone size={18} className="text-indigo-400 shrink-0" />
                                        <div className="text-sm">
                                            <p className="text-white/30 text-xs">Téléphone</p>
                                            <p>{partner.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-white/70 border-t border-white/10 pt-4 mt-4">
                                        < ShieldAlert size={18} className="text-indigo-400 shrink-0" />
                                        <div className="text-sm">
                                            <p className="text-white/30 text-xs">Contact Principal</p>
                                            <p className="font-bold">{partner.contact_person_name || 'N/A'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Bookings for this Corporate Partner */}
                        <div className="md:col-span-2 space-y-6">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
                                <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                    <History className="text-indigo-400" />
                                    Réservations B2B Récentes
                                </h4>

                                {partner.bookings && partner.bookings.length > 0 ? (
                                    <div className="space-y-4">
                                        {partner.bookings.map((booking) => (
                                            <Link
                                                key={booking.id}
                                                href={route('bookings.show', booking.id)}
                                                className="block p-4 rounded-xl bg-white/5 border border-white/5 hover:border-indigo-500/30 transition-all"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-white font-medium">#{booking.booking_number}</p>
                                                        <p className="text-white/40 text-xs">
                                                            {new Date(booking.check_in_date).toLocaleDateString()} - {new Date(booking.check_out_date).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-indigo-400 font-bold">{booking.total_amount} $</span>
                                                        <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${booking.status === 'confirmed' ? 'text-indigo-400' : 'text-emerald-400'
                                                            }`}>
                                                            {booking.status}
                                                        </p>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-white/30 border border-dashed border-white/10 rounded-xl">
                                        Aucune réservation associée à ce compte.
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
