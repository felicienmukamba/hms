import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head, Link } from '@inertiajs/react';
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Calendar,
    ChevronRight,
    BadgeCheck,
    Clock,
    AlertCircle,
    Edit2
} from 'lucide-react';

export default function Index({ bookings }: any) {
    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'checked_in': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'checked_out': return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
            case 'cancelled': return 'bg-destructive/10 text-destructive border-destructive/20';
            default: return 'bg-primary/10 text-primary border-primary/20';
        }
    };

    return (
        <Layout
            header={
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter">Réservations</h1>
                        <p className="text-muted-foreground mt-1 font-medium">Gérez les séjours et clients en temps réel.</p>
                    </div>
                    <Link
                        href={route('bookings.create')}
                        className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-primary/20"
                    >
                        <Plus size={20} /> Nouvelle Réservation
                    </Link>
                </div>
            }
        >
            <Head title="Réservations" />

            {/* Filters & Search */}
            <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex-1 min-w-[300px] relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <input
                        type="text"
                        placeholder="Rechercher par nom, chambre ou numéro de réservation..."
                        className="w-full pl-12 pr-4 py-3.5 bg-card border border-border rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    />
                </div>
                <button className="flex items-center gap-2 px-5 py-3.5 bg-card border border-border rounded-2xl font-semibold hover:bg-accent transition-colors">
                    <Filter size={20} /> Filtres
                </button>
            </div>

            {/* Table / List */}
            <div className="bg-card border border-border rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="border-b border-border bg-muted/30">
                                <th className="text-left p-6 font-bold text-sm uppercase tracking-wider">Client</th>
                                <th className="text-left p-6 font-bold text-sm uppercase tracking-wider">Chambre</th>
                                <th className="text-left p-6 font-bold text-sm uppercase tracking-wider">Séjour</th>
                                <th className="text-left p-6 font-bold text-sm uppercase tracking-wider">Statut</th>
                                <th className="text-left p-6 font-bold text-sm uppercase tracking-wider text-right">Montant</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {bookings.data.map((booking: any) => (
                                <tr key={booking.id} className="hover:bg-accent/30 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center font-bold text-primary">
                                                {booking.client?.first_name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold">{booking.client?.first_name} {booking.client?.last_name || booking.client?.company_name}</p>
                                                <p className="text-xs text-muted-foreground font-mono">{booking.booking_number}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div>
                                            <p className="font-bold">Chambre {booking.room?.room_number}</p>
                                            <p className="text-xs text-muted-foreground">{booking.room?.room_type?.name}</p>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="text-xs">
                                                <p className="font-bold">{new Date(booking.check_in_date).toLocaleDateString()}</p>
                                                <p className="text-muted-foreground">{new Date(booking.check_out_date).toLocaleDateString()}</p>
                                            </div>
                                            <ChevronRight size={14} className="text-muted-foreground" />
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusStyles(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="p-6 text-right">
                                        <p className="font-bold tracking-tight">${booking.total_amount}</p>
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Link href={route('bookings.show', booking.id)} className="p-2 hover:bg-accent rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                                                <MoreHorizontal size={20} />
                                            </Link>
                                            <Link href={route('bookings.edit', booking.id)} className="p-2 hover:bg-accent rounded-lg transition-colors text-muted-foreground hover:text-primary">
                                                <Edit2 size={18} />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Placeholder */}
                <div className="p-6 border-t border-border flex justify-between items-center bg-muted/20">
                    <p className="text-sm text-muted-foreground">
                        Affichage de <span className="font-bold text-foreground">{bookings.from}</span> à <span className="font-bold text-foreground">{bookings.to}</span> sur <span className="font-bold text-foreground">{bookings.total}</span> réservations
                    </p>
                    <div className="flex gap-2">
                        {bookings.links.map((link: any, i: number) => (
                            <Link
                                key={i}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${link.active ? 'bg-primary text-primary-foreground' : 'bg-card border border-border hover:bg-accent'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
