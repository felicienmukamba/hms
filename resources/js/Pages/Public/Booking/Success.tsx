import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, Calendar, MapPin, Share2, Download, ArrowRight, Home } from 'lucide-react';
import Navbar from '@/Components/Navbar';

interface Booking {
    id: number;
    booking_number: string;
    check_in: string;
    check_out: string;
    room: {
        name: string;
        room_type: {
            name: string;
        };
    };
}

interface Props {
    booking: Booking;
}

export default function Success({ booking }: Props) {
    return (
        <div className="min-h-screen bg-background font-inter">
            <Head title="Réservation Confirmée !" />
            <Navbar />

            <main className="pt-32 pb-20 max-w-3xl mx-auto px-6 text-center">
                <div className="mb-12 inline-flex relative">
                    <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full scale-150 animate-pulse" />
                    <div className="relative w-32 h-32 rounded-[3rem] bg-emerald-500 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 rotate-6">
                        <CheckCircle2 size={64} strokeWidth={2.5} />
                    </div>
                </div>

                <div className="mb-12">
                    <p className="text-primary font-black uppercase tracking-[0.4em] mb-4 text-sm">C'est Confirmé !</p>
                    <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-6">
                        Merci de votre <br />
                        <span className="text-primary italic">Confiance.</span>
                    </h1>
                    <p className="text-lg text-muted-foreground font-medium max-w-xl mx-auto leading-relaxed">
                        Votre réservation <span className="text-foreground font-black">#{booking.booking_number}</span> est maintenant validée.
                        Un email de confirmation vient de vous être envoyé.
                    </p>
                </div>

                <div className="bg-card border border-border rounded-[3rem] p-8 lg:p-12 shadow-2xl mb-12 text-left space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-primary">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Période du séjour</p>
                                <p className="font-black text-sm">{booking.check_in} — {booking.check_out}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-primary">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Localisation</p>
                                <p className="font-black text-sm">LuxHMS Sainte-Famille, Kinshasa</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-secondary/30 flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Type de Chambre</p>
                            <p className="font-black">{booking.room.room_type.name} - {booking.room.name}</p>
                        </div>
                        <Link href={route('dashboard')} className="p-4 rounded-xl bg-white border border-border shadow-sm hover:scale-110 transition-transform">
                            <Share2 size={20} />
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex-1 py-5 rounded-2xl bg-primary text-primary-foreground font-black shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all hover:scale-[1.02]">
                            <Download size={20} />
                            TÉLÉCHARGER LE REÇU
                        </button>
                        <Link href="/" className="flex-1 py-5 rounded-2xl bg-secondary text-secondary-foreground font-black flex items-center justify-center gap-3 transition-colors hover:bg-secondary/80">
                            <Home size={20} />
                            RETOUR À L'ACCUEIL
                        </Link>
                    </div>
                </div>

                <div className="flex justify-center items-center gap-8 text-xs font-bold text-muted-foreground">
                    <p className="flex items-center gap-2">
                        <ArrowRight size={14} className="text-primary" />
                        Check-in à 14:00
                    </p>
                    <p className="flex items-center gap-2">
                        <ArrowRight size={14} className="text-primary" />
                        Check-out à 11:00
                    </p>
                </div>
            </main>
        </div>
    );
}
