import React, { useEffect, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import Navbar from '@/Components/Navbar';
import { cn } from '@/lib/utils';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ShieldCheck,
    CreditCard,
    Smartphone,
    Zap,
    ArrowRight,
    Star,
    CheckCircle2,
    Calendar,
    Users
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Welcome({ auth }: PageProps) {
    const heroRef = useRef<HTMLDivElement>(null);
    const { data, setData, get, processing } = useForm({
        check_in: new Date().toISOString().split('T')[0],
        check_out: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
        guests: 2,
    });

    useEffect(() => {
        // Hero Animations
        const ctx = gsap.context(() => {
            gsap.from('.hero-content > *', {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power4.out"
            });

            gsap.from('.hero-image', {
                scale: 1.1,
                opacity: 0,
                duration: 1.5,
                ease: "power2.out"
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        get(route('public.booking.search'));
    };

    return (
        <div className="min-h-screen bg-background font-inter selection:bg-primary/30" ref={heroRef}>
            <Head title="Bienvenue" />
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
                        <div className="flex-1 hero-content text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-widest mb-6 uppercase">
                                <Star size={12} fill="currentColor" />
                                <span>L'HÉBERGEMENT DE LUXE RÉINVENTÉ</span>
                            </div>
                            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
                                Votre Séjour <br />
                                <span className="text-primary italic">Inoubliable.</span>
                            </h1>
                            <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed font-medium">
                                Découvrez une fusion parfaite entre élégance intemporelle et confort moderne.
                                Réservez dès maintenant votre expérience dans l'un de nos établissements d'exception.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="#rooms"
                                    className="px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-black text-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 shadow-2xl shadow-primary/30"
                                >
                                    Explorer nos Chambres
                                    <ArrowRight size={20} />
                                </Link>
                                <Link
                                    href={route('login')}
                                    className="px-10 py-5 rounded-2xl bg-secondary text-secondary-foreground font-black text-lg hover:bg-secondary/80 transition-colors flex items-center justify-center"
                                >
                                    Espace Client
                                </Link>
                            </div>
                        </div>

                        <div className="flex-1 relative">
                            <div className="hero-image relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-background aspect-[4/5] lg:aspect-square group">
                                <img
                                    src="/brain/fa9e4f53-6373-4cdf-b997-4f301e7b11b4/hotel_hero_landing_1766711442099.png"
                                    alt="Luxury Hotel Lobby"
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                <div className="absolute bottom-10 left-10 text-white">
                                    <p className="text-sm font-bold uppercase tracking-[0.3em] mb-2 text-primary">Sainte-Famille</p>
                                    <h3 className="text-3xl font-black tracking-tighter">Suite Présidentielle</h3>
                                </div>
                            </div>

                            {/* Floating Stats */}
                            <div className="absolute -top-6 -right-6 p-6 rounded-3xl bg-background/60 backdrop-blur-2xl border border-white/20 shadow-2xl hero-content hidden lg:block">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary">
                                        <Star size={24} fill="currentColor" />
                                    </div>
                                    <div>
                                        <p className="text-lg font-black tracking-tighter">4.9/5</p>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Score Satisfaction</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Search Bar Form */}
                    <form onSubmit={handleSearch} className="relative z-20 -mt-10 lg:-mt-20">
                        <div className="max-w-5xl mx-auto bg-background/80 backdrop-blur-3xl p-4 lg:p-8 rounded-[2.5rem] shadow-2xl border border-border flex flex-col lg:flex-row items-center gap-6">
                            <div className="flex-[1.5] w-full flex flex-col gap-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Arrivée</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                    <input
                                        type="date"
                                        value={data.check_in}
                                        onChange={e => setData('check_in', e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-secondary/50 border-transparent focus:ring-primary focus:border-primary font-bold text-foreground"
                                    />
                                </div>
                            </div>
                            <div className="flex-[1.5] w-full flex flex-col gap-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Départ</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                    <input
                                        type="date"
                                        value={data.check_out}
                                        onChange={e => setData('check_out', e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-secondary/50 border-transparent focus:ring-primary focus:border-primary font-bold text-foreground"
                                    />
                                </div>
                            </div>
                            <div className="flex-1 w-full flex flex-col gap-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Voyageurs</label>
                                <div className="relative">
                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                    <select
                                        value={data.guests}
                                        onChange={e => setData('guests', parseInt(e.target.value))}
                                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-secondary/50 border-transparent focus:ring-primary focus:border-primary font-bold text-foreground appearance-none"
                                    >
                                        <option value={1}>1 Adulte</option>
                                        <option value={2}>2 Adultes</option>
                                        <option value={3}>3 Adultes</option>
                                        <option value={4}>Groupe (+4)</option>
                                    </select>
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full lg:w-auto px-12 py-5 bg-primary text-primary-foreground font-black rounded-2xl shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
                            >
                                RECHERCHER
                            </button>
                        </div>
                    </form>
                </div>

                {/* Animated Background Elements */}
                <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
                <div className="absolute bottom-0 -left-20 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
            </section>

            {/* Room Showcase Section */}
            <section id="rooms" className="py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <p className="text-primary font-black uppercase tracking-[0.3em] mb-4 text-xs">Nos Résidences</p>
                            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter">Un Confort Inégalé</h2>
                        </div>
                        <Link href="/booking/search" className="font-black text-sm uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-primary transition-colors">Tout voir</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Suite Exécutive",
                                img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
                                price: "180",
                                size: "45m²"
                            },
                            {
                                name: "Chambre Deluxe Jardin",
                                img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
                                price: "120",
                                size: "35m²"
                            },
                            {
                                name: "Penthouse Horizon",
                                img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
                                price: "350",
                                size: "85m²"
                            }
                        ].map((room, i) => (
                            <div key={i} className="group relative rounded-[2.5rem] overflow-hidden bg-white shadow-xl transition-all hover:-translate-y-4 duration-500 border border-border/50">
                                <div className="aspect-[3/4] overflow-hidden">
                                    <img src={room.img} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                                <div className="absolute bottom-8 left-8 right-8 text-white">
                                    <div className="flex justify-between items-end mb-4">
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-primary/80 mb-1">{room.size} • Vue Ville</p>
                                            <h3 className="text-2xl font-black tracking-tighter">{room.name}</h3>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-bold opacity-60">À partir de</p>
                                            <p className="text-2xl font-black text-primary">${room.price}</p>
                                        </div>
                                    </div>
                                    <Link
                                        href={route('public.booking.search', { check_in: data.check_in, check_out: data.check_out, guests: data.guests })}
                                        className="w-full py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-black hover:bg-white hover:text-black transition-all flex items-center justify-center"
                                    >
                                        RÉSERVER
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-card/30 border-y border-border/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <p className="text-primary font-black uppercase tracking-[0.3em] mb-4 text-xs">Innovation</p>
                        <h2 className="text-3xl lg:text-6xl font-black tracking-tighter mb-4">La Technologie au Service du Luxe</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
                            Une infrastructure invisible, une expérience mémorable.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 features-grid">
                        {[
                            {
                                icon: ShieldCheck,
                                title: "Sécurité Totale",
                                desc: "Vos données et votre vie privée sont notre priorité absolue.",
                                color: "bg-blue-500/10 text-blue-500"
                            },
                            {
                                icon: Smartphone,
                                title: "QR Room Service",
                                desc: "Commandez instantanément depuis votre chambre sans téléchargement.",
                                color: "bg-purple-500/10 text-purple-500"
                            },
                            {
                                icon: CreditCard,
                                title: "Paiements Flexibles",
                                desc: "Toutes les solutions de paiement locales et internationales intégrées.",
                                color: "bg-orange-500/10 text-orange-500"
                            },
                            {
                                icon: Zap,
                                title: "Smart Check-in",
                                desc: "Gagnez du temps avec notre système d'enregistrement automatisé.",
                                color: "bg-emerald-500/10 text-emerald-500"
                            }
                        ].map((feature, i) => (
                            <div key={i} className="feature-card p-10 rounded-[2.5rem] bg-background border border-border hover:border-primary/30 transition-all group hover:shadow-2xl hover:shadow-primary/5">
                                <div className={cn("inline-flex p-4 rounded-2xl mb-8 group-hover:scale-110 transition-transform", feature.color)}>
                                    <feature.icon size={28} />
                                </div>
                                <h3 className="text-xl font-black tracking-tight mb-4">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="relative rounded-[3rem] bg-primary p-12 lg:p-24 overflow-hidden">
                        <div className="relative z-10 text-center text-primary-foreground">
                            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter mb-8 max-w-3xl mx-auto italic leading-tight">
                                Prêt pour une Expérience Hors du Commun ?
                            </h2>
                            <p className="text-lg opacity-80 mb-12 max-w-xl mx-auto font-medium">
                                Joignez-vous à nos membres privilégiés et profitez d'avantages exclusifs dès votre première réservation.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <Link
                                    href={route('register')}
                                    className="px-10 py-5 rounded-2xl bg-white text-primary font-black text-lg hover:scale-105 transition-all shadow-2xl"
                                >
                                    Devenir Membre
                                </Link>
                                <button className="px-10 py-5 rounded-2xl bg-black/10 text-white font-black text-lg hover:bg-black/20 transition-all border border-white/20 backdrop-blur-sm">
                                    Nous Contacter
                                </button>
                            </div>
                        </div>
                        {/* Decorative Circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-border bg-card/20">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
                    <div className="col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black">L</div>
                            <span className="text-2xl font-black tracking-tighter">LuxHMS</span>
                        </div>
                        <p className="text-muted-foreground text-sm max-w-xs leading-relaxed font-medium">
                            Le luxe au bout des doigts. Boutique-hotels, résidences privées et services d'exception.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-black text-xs uppercase tracking-widest mb-6">Hébergement</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                            <li><Link href="#" className="hover:text-primary transition-colors">Nos Suites</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Résidences</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Offres Spéciales</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-black text-xs uppercase tracking-widest mb-6">Services</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                            <li><Link href="#" className="hover:text-primary transition-colors">Room Service</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Conciergerie</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Spa & Bien-être</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-black text-xs uppercase tracking-widest mb-6">Entreprise</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                            <li><Link href="#" className="hover:text-primary transition-colors">À Propos</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Partenaires</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground">
                    <p>© 2025 LuxHMS. Tous droits réservés.</p>
                    <div className="flex gap-8">
                        <Link href="#">Confidentialité</Link>
                        <Link href="#">Mentions Légales</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
