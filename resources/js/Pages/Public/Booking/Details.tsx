import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { Star, ShieldCheck, CreditCard, Smartphone, Zap, ArrowRight, Bed, Users, Maximize, Calendar, Mail, Phone, User as UserIcon } from 'lucide-react';
import Navbar from '@/Components/Navbar';
import { cn } from '@/lib/utils';
import InputError from '@/Components/InputError';

interface RoomType {
    id: number;
    name: string;
    description: string;
    base_price: string;
    capacity: number;
}

interface Props {
    room_type: RoomType;
    search_params: {
        check_in: string;
        check_out: string;
        guests: number;
    };
}

export default function Details({ room_type, search_params }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        room_type_id: room_type.id,
        check_in: search_params.check_in,
        check_out: search_params.check_out,
        guests: search_params.guests,
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('public.booking.reserve'));
    };

    return (
        <div className="min-h-screen bg-background font-inter">
            <Head title={`Réserver ${room_type.name}`} />
            <Navbar />

            <main className="pt-32 pb-20 max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left Side: Summary & Details */}
                    <div className="flex-1">
                        <Link href="/booking/search" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-8">
                            <ArrowRight size={16} className="rotate-180" />
                            Retour aux résultats
                        </Link>

                        <p className="text-primary font-black uppercase tracking-[0.3em] mb-4 text-xs">Finalisez votre séjour</p>
                        <h1 className="text-4xl lg:text-6xl font-black tracking-tighter mb-8 leading-tight">
                            {room_type.name}
                        </h1>

                        <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl mb-12 border border-border">
                            <img
                                src={`https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200&sig=${room_type.id}`}
                                alt={room_type.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="space-y-12">
                            <section>
                                <h3 className="text-2xl font-black tracking-tighter mb-6">À propos de cette chambre</h3>
                                <p className="text-muted-foreground font-medium leading-relaxed mb-8">
                                    {room_type.description || "Profitez d'un espace luxueux conçu pour votre confort ultime. Chaque détail a été pensé pour créer une atmosphère apaisante et raffinée."}
                                </p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {[
                                        { icon: Users, label: `Capacité: ${room_type.capacity} Pers.` },
                                        { icon: Maximize, label: "Espace: 45m²" },
                                        { icon: Bed, label: "Lit: King Size" },
                                        { icon: Star, label: "Vue: Panoramique" }
                                    ].map((feat, i) => (
                                        <div key={i} className="p-4 rounded-2xl bg-card border border-border text-center">
                                            <feat.icon size={20} className="mx-auto mb-2 text-primary" />
                                            <p className="text-[10px] font-black uppercase tracking-widest">{feat.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <h3 className="text-2xl font-black tracking-tighter mb-6">Services Inclus</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        "Petit-déjeuner buffet gastronomique",
                                        "Accès illimité au Spa et à la piscine",
                                        "WiFi haute vitesse gratuit",
                                        "Service de conciergerie 24/7",
                                        "Mini-bar avec produits locaux sélectionnés",
                                        "Navette aéroport (sous réserve de disponibilité)"
                                    ].map((service, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm font-bold">
                                            <Zap size={16} className="text-emerald-500" />
                                            <span>{service}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>

                    {/* Right Side: Booking Form */}
                    <div className="lg:w-[450px]">
                        <div className="sticky top-32 p-8 lg:p-10 rounded-[3rem] bg-card border border-border shadow-2xl">
                            <div className="mb-10 flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total estimé</p>
                                    <p className="text-4xl font-black text-primary">${room_type.base_price}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full">Meilleur Prix</p>
                                </div>
                            </div>

                            <form onSubmit={submit} className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="flex-1 space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Prénom</label>
                                        <div className="relative">
                                            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                            <input
                                                type="text"
                                                value={data.first_name}
                                                onChange={e => setData('first_name', e.target.value)}
                                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-secondary/30 border-transparent focus:ring-primary focus:border-primary font-bold transition-all"
                                                placeholder="Jean"
                                                required
                                            />
                                        </div>
                                        <InputError message={errors.first_name} />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Nom</label>
                                        <input
                                            type="text"
                                            value={data.last_name}
                                            onChange={e => setData('last_name', e.target.value)}
                                            className="w-full px-4 py-4 rounded-2xl bg-secondary/30 border-transparent focus:ring-primary focus:border-primary font-bold transition-all"
                                            placeholder="Dupont"
                                            required
                                        />
                                        <InputError message={errors.last_name} />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={e => setData('email', e.target.value)}
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-secondary/30 border-transparent focus:ring-primary focus:border-primary font-bold transition-all"
                                            placeholder="jean.dupont@email.com"
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.email} />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Téléphone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                        <input
                                            type="tel"
                                            value={data.phone}
                                            onChange={e => setData('phone', e.target.value)}
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-secondary/30 border-transparent focus:ring-primary focus:border-primary font-bold transition-all"
                                            placeholder="+243 ..."
                                            required
                                        />
                                    </div>
                                    <InputError message={errors.phone} />
                                </div>

                                <div className="p-6 rounded-2xl bg-secondary/20 border border-border">
                                    <div className="flex items-center gap-4 mb-4">
                                        <Calendar className="text-primary" size={20} />
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Séjour</p>
                                            <p className="text-sm font-bold">{data.check_in} au {data.check_out}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Users className="text-primary" size={20} />
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Voyageurs</p>
                                            <p className="text-sm font-bold">{data.guests} Personnes</p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full py-5 bg-primary text-primary-foreground font-black rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    PRO CÉDER AU PAIEMENT
                                    <ArrowRight size={20} />
                                </button>

                                <div className="text-center">
                                    <p className="text-[10px] font-bold text-muted-foreground flex items-center justify-center gap-2">
                                        <ShieldCheck size={12} className="text-emerald-500" />
                                        Paiement 100% sécurisé via passerelle cryptée
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
