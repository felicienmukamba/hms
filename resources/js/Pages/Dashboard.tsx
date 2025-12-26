import React, { useState, useEffect } from 'react';
import Layout from '@/Layouts/Layout';
import { Head } from '@inertiajs/react';
import {
    Users,
    Bed,
    Coffee,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    Hotel,
    AlertCircle
} from 'lucide-react';
import OnboardingTour from '@/Components/OnboardingTour';
import { cn } from '@/lib/utils';

const onboardingSteps = [
    {
        title: "Bienvenue sur LuxHMS",
        description: "Votre nouveau système de gestion hôtelière premium est prêt. Commençons la visite !",
        target: "header",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Partenaires B2B",
        description: "Gérez vos clients entreprises et leurs limites de crédit ici.",
        target: "a[href*='corporate-partners']",
        image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Menu & Inventaire",
        description: "Vos stocks sont automatiquement déduits lors des commandes de room service.",
        target: "a[href*='menu']",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Statistiques Clés",
        description: "Suivez vos performances et alertes de stock en temps réel.",
        target: ".grid-cols-4",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    }
];

export default function Dashboard({ auth, stats, recent_bookings }: any) {
    const [showOnboarding, setShowOnboarding] = useState(false);

    useEffect(() => {
        const completed = localStorage.getItem('hms_onboarding_completed');
        if (!completed) {
            setShowOnboarding(true);
        }
    }, []);
    const cards = [
        { name: 'Arrivées Aujourd\'hui', value: stats.active_bookings, icon: Bed, color: 'text-blue-500', bg: 'bg-blue-500/10', trend: '+12%', trendUp: true },
        { name: 'Chambres Disponibles', value: stats.available_rooms, icon: Hotel, color: 'text-emerald-500', bg: 'bg-emerald-500/10', trend: '-2', trendUp: false },
        { name: 'Commandes en Cours', value: stats.pending_orders, icon: Coffee, color: 'text-orange-500', bg: 'bg-orange-500/10', trend: '+5', trendUp: true },
        {
            name: 'Alertes Stock',
            value: stats.low_stock_count,
            icon: AlertCircle,
            color: stats.low_stock_count > 0 ? 'text-rose-500' : 'text-gray-400',
            bg: stats.low_stock_count > 0 ? 'bg-rose-500/10' : 'bg-gray-500/10',
            trend: stats.low_stock_count > 0 ? 'Action Requise' : 'Ok',
            trendUp: stats.low_stock_count === 0
        },
    ];

    return (
        <Layout
            header={
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter mb-2 text-foreground">
                            Bonjour, {auth.user?.name.split(' ')[0]} 👋
                        </h1>
                        <p className="text-muted-foreground font-medium italic">
                            Voici ce qui se passe dans votre établissement aujourd'hui.
                        </p>
                    </div>
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-black uppercase tracking-widest text-primary/60">
                            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                        <p className="text-[10px] font-bold text-muted-foreground/40 mt-1">DERNIÈRE MISE À JOUR : {new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            {showOnboarding && (
                <OnboardingTour
                    steps={onboardingSteps}
                    onComplete={() => {
                        setShowOnboarding(false);
                        localStorage.setItem('hms_onboarding_completed', 'true');
                    }}
                />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {cards.map((card) => (
                    <div key={card.name} className={cn(
                        "group p-6 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5",
                        card.name === 'Alertes Stock' && stats.low_stock_count > 0 && "border-rose-200 bg-rose-50/30"
                    )}>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform`}>
                                <card.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold ${card.trendUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {card.trend}
                            </div>
                        </div>
                        <h3 className="text-muted-foreground text-sm font-medium mb-1">{card.name}</h3>
                        <p className="text-2xl font-bold tracking-tight">{card.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Bookings */}
                <div className="lg:col-span-2 p-8 rounded-3xl bg-card border border-border">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-bold">Réservations Récentes</h2>
                        <button className="text-sm font-semibold text-primary hover:underline">Voir tout</button>
                    </div>

                    <div className="space-y-4">
                        {recent_bookings.map((booking: any) => (
                            <div key={booking.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-accent/50 transition-colors border border-transparent hover:border-border">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center font-bold text-muted-foreground">
                                        {booking.client?.first_name?.charAt(0) || 'C'}
                                    </div>
                                    <div>
                                        <p className="font-bold">{booking.client?.first_name} {booking.client?.last_name || booking.client?.company_name}</p>
                                        <p className="text-xs text-muted-foreground">Chambre {booking.room?.room_number} • {booking.status}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">${booking.total_amount}</p>
                                    <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                                        <Clock size={12} /> {new Date(booking.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Activity */}
                <div className="p-8 rounded-3xl bg-primary text-primary-foreground shadow-2xl shadow-primary/20 flex flex-col justify-between overflow-hidden relative">
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold mb-4">Actions Rapides</h2>
                        <p className="text-primary-foreground/80 text-sm mb-8 leading-relaxed">
                            Gérez votre hôtel avec élégance. Créez une nouvelle réservation ou gérez le menu en un clic.
                        </p>

                        <div className="space-y-3">
                            <button className="w-full py-3 px-4 rounded-xl bg-white text-primary font-bold hover:scale-[1.02] transition-transform shadow-lg">
                                Nouvelle Réservation
                            </button>
                            <button className="w-full py-3 px-4 rounded-xl bg-primary-foreground/10 text-white font-bold hover:bg-primary-foreground/20 transition-all border border-white/10">
                                Générer Rapports
                            </button>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute top-10 -left-10 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                </div>
            </div>
        </Layout>
    );
}
