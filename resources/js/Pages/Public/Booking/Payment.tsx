import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { ShieldCheck, CreditCard, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import Navbar from '@/Components/Navbar';
import { cn } from '@/lib/utils';

interface Booking {
    id: number;
    booking_number: string;
    total_amount: number;
    room: {
        name: string;
        room_type: {
            name: string;
        };
    };
    client: {
        name: string;
    };
}

interface Props {
    booking: Booking;
}

export default function Payment({ booking }: Props) {
    const [method, setMethod] = useState<'card' | 'momo' | 'flexpay'>('card');
    const { post, processing } = useForm({});

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('public.booking.confirm', booking.id));
    };

    return (
        <div className="min-h-screen bg-background font-inter">
            <Head title="Finalisez votre Paiement" />
            <Navbar />

            <main className="pt-32 pb-20 max-w-5xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Payment Options */}
                    <div className="flex-1">
                        <p className="text-primary font-black uppercase tracking-[0.3em] mb-4 text-xs">Étape Finale</p>
                        <h1 className="text-4xl lg:text-5xl font-black tracking-tighter mb-8">
                            Paiement <br />
                            <span className="text-primary italic">Sécurisé.</span>
                        </h1>

                        <form onSubmit={handlePayment} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {[
                                    { id: 'card', name: 'Carte Bancaire', desc: 'Stripe / VISA / Master', icon: CreditCard },
                                    { id: 'momo', name: 'Mobile Money', desc: 'M-Pesa / Orange / Airtel', icon: ShieldCheck },
                                    { id: 'flexpay', name: 'FlexPay', desc: 'Paiement local direct', icon: Zap }
                                ].map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setMethod(opt.id as any)}
                                        className={cn(
                                            "p-6 rounded-3xl border-2 transition-all text-left group",
                                            method === opt.id
                                                ? "border-primary bg-primary/5 shadow-xl shadow-primary/5"
                                                : "border-border bg-card hover:border-primary/50"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors",
                                            method === opt.id ? "bg-primary text-white" : "bg-secondary text-muted-foreground group-hover:text-primary"
                                        )}>
                                            <opt.icon size={20} />
                                        </div>
                                        <p className="font-black text-sm mb-1">{opt.name}</p>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-tight">{opt.desc}</p>
                                    </button>
                                ))}
                            </div>

                            <div className="p-8 rounded-[2.5rem] bg-card border border-border shadow-soft flex flex-col gap-6">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span className="text-muted-foreground">Chambre ({booking.room.room_type.name})</span>
                                        <span>${booking.total_amount}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm font-bold">
                                        <span className="text-muted-foreground">Frais de service (0%)</span>
                                        <span className="text-emerald-500">$0.00</span>
                                    </div>
                                    <div className="h-px bg-border my-2" />
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-black tracking-tighter">Total à payer</span>
                                        <span className="text-3xl font-black text-primary">${booking.total_amount}</span>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full py-5 bg-primary text-primary-foreground font-black rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    PAYER MAINTENANT
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Order Summary Summary Bubble */}
                    <div className="lg:w-80">
                        <div className="sticky top-32 p-8 rounded-[2.5rem] bg-indigo-600 text-white shadow-2xl overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-black tracking-tighter mb-6">Récapitulatif</h3>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Réservation No</p>
                                        <p className="font-black">{booking.booking_number}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Client</p>
                                        <p className="font-black">{booking.client.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Destination</p>
                                        <p className="font-black">LuxHMS Sainte-Famille</p>
                                    </div>
                                </div>

                                <div className="mt-12 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center text-center">
                                    <CheckCircle2 size={32} className="mb-4 text-emerald-400" />
                                    <p className="text-xs font-bold leading-relaxed">Votre réservation sera confirmée instantanément après paiement.</p>
                                </div>
                            </div>

                            {/* Decorative background elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
