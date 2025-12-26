import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Star, ArrowRight, Bed, Users, Maximize, Wifi, Wind, Coffee } from 'lucide-react';
import Navbar from '@/Components/Navbar';
import { cn } from '@/lib/utils';

interface RoomType {
    id: number;
    name: string;
    description: string;
    base_price: string;
    capacity: number;
    available_count: number;
}

interface Props {
    room_types: RoomType[];
    search_params: {
        check_in: string;
        check_out: string;
        guests: number;
    };
}

export default function Search({ room_types, search_params }: Props) {
    return (
        <div className="min-h-screen bg-background font-inter">
            <Head title="Résultats de Recherche" />
            <Navbar />

            <main className="pt-32 pb-20 max-w-7xl mx-auto px-6">
                {/* Search Header */}
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <p className="text-primary font-black uppercase tracking-[0.3em] mb-4 text-xs">Disponibilités</p>
                        <h1 className="text-4xl lg:text-6xl font-black tracking-tighter">
                            Trouvez votre <br />
                            <span className="text-primary italic">Havre de Paix.</span>
                        </h1>
                    </div>
                    <div className="bg-card/50 backdrop-blur-xl border border-border p-6 rounded-3xl flex items-center gap-8">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Dates</p>
                            <p className="font-bold">{search_params.check_in} — {search_params.check_out}</p>
                        </div>
                        <div className="w-px h-8 bg-border" />
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Voyageurs</p>
                            <p className="font-bold">{search_params.guests} Personnes</p>
                        </div>
                        <Link href="/" className="ml-4 p-3 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors">
                            Modifier
                        </Link>
                    </div>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 gap-12">
                    {room_types.length > 0 ? (
                        room_types.map((type) => (
                            <div key={type.id} className="group relative bg-card rounded-[3rem] overflow-hidden border border-border shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col lg:flex-row">
                                {/* Image Section */}
                                <div className="lg:w-2/5 relative overflow-hidden aspect-[16/9] lg:aspect-auto">
                                    <img
                                        src={`https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800&sig=${type.id}`}
                                        alt={type.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-background/80 backdrop-blur-md border border-white/20 text-xs font-black uppercase tracking-widest">
                                        {type.available_count} Dispo{type.available_count > 1 ? 's' : ''}
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="flex-1 p-8 lg:p-12 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-6">
                                            <h2 className="text-3xl lg:text-4xl font-black tracking-tighter">{type.name}</h2>
                                            <div className="text-right">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Par Nuit</p>
                                                <p className="text-3xl font-black text-primary">${type.base_price}</p>
                                            </div>
                                        </div>

                                        <p className="text-muted-foreground mb-8 line-clamp-2 font-medium">
                                            {type.description || "Une expérience de séjour exceptionnelle alliant confort moderne et élégance intemporelle."}
                                        </p>

                                        {/* Features */}
                                        <div className="flex flex-wrap gap-6 mb-10">
                                            <div className="flex items-center gap-2 text-sm font-bold">
                                                <Users size={18} className="text-primary" />
                                                <span>Jusqu'à {type.capacity} pers.</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm font-bold">
                                                <Maximize size={18} className="text-primary" />
                                                <span>45 m²</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm font-bold">
                                                <Wifi size={18} className="text-primary" />
                                                <span>WiFi Ultra Rapide</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm font-bold">
                                                <Coffee size={18} className="text-primary" />
                                                <span>Petit Déjeuner</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link
                                            href={route('public.booking.details', { roomType: type.id, ...search_params })}
                                            className="px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-black text-center hover:scale-[1.02] transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
                                        >
                                            RÉSERVER CETTE CHAMBRE
                                            <ArrowRight size={20} />
                                        </Link>
                                        <button className="px-10 py-5 rounded-2xl bg-secondary text-secondary-foreground font-black hover:bg-secondary/80 transition-colors">
                                            En savoir plus
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-card rounded-[3rem] border border-dashed border-border">
                            <h2 className="text-2xl font-black mb-4">Aucune chambre disponible</h2>
                            <p className="text-muted-foreground mb-8">Essayez de modifier vos dates ou le nombre de voyageurs.</p>
                            <Link href="/" className="px-8 py-4 bg-primary text-primary-foreground font-black rounded-2xl">
                                Retour à l'accueil
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
