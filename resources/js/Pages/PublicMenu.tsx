import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Utensils, Info, ShoppingCart, Plus, Minus, Search, CheckCircle2, ArrowRight, Loader2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import axios from 'axios';

interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    image_url: string;
    preparation_time: number;
}

interface Category {
    id: number;
    name: string;
    items: MenuItem[];
}

interface Props {
    type: 'room_service' | 'restaurant';
    room?: any;
    table?: any;
    booking?: any;
    menu: Category[];
}

export default function PublicMenu({ room, table, menu, booking, type }: Props) {
    const [cart, setCart] = useState<any[]>([]);
    const [activeCategory, setActiveCategory] = useState(menu[0]?.id);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState<any>(null);

    const addToCart = (item: any) => {
        const existing = cart.find(i => i.id === item.id);
        if (existing) {
            setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    const removeFromCart = (item: any) => {
        const existing = cart.find(i => i.id === item.id);
        if (existing.quantity === 1) {
            setCart(cart.filter(i => i.id !== item.id));
        } else {
            setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i));
        }
    };

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const handlePlaceOrder = async () => {
        setIsSubmitting(true);
        try {
            const response = await axios.post(route('public.order.store'), {
                type,
                room_id: room?.id,
                booking_id: booking?.id,
                table_id: table?.id,
                items: cart.map(i => ({ id: i.id, quantity: i.quantity })),
                special_instructions: specialInstructions,
            });
            setOrderSuccess(response.data.order);
            setCart([]);
            setIsCheckingOut(false);
        } catch (error) {
            console.error(error);
            alert("Erreur lors de la commande. Veuillez réessayer.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center font-inter">
                <div className="w-24 h-24 rounded-[2rem] bg-emerald-500 text-white flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/20">
                    <CheckCircle2 size={48} strokeWidth={2.5} />
                </div>
                <h1 className="text-4xl font-black tracking-tighter mb-4">Commande Confirmée !</h1>
                <p className="text-muted-foreground font-medium mb-8 max-w-sm">
                    Votre commande <span className="text-foreground font-bold">#{orderSuccess.order_number}</span> est en cours de préparation.
                </p>
                <div className="bg-card border border-border p-6 rounded-3xl w-full max-w-sm mb-12 text-left space-y-4">
                    <div className="flex justify-between items-center text-sm font-bold">
                        <span className="text-muted-foreground">Localisation</span>
                        <span>{type === 'room_service' ? `Chambre ${room.room_number}` : `Table ${table.table_number}`}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold">
                        <span className="text-muted-foreground">Total</span>
                        <span className="text-primary">${orderSuccess.total}</span>
                    </div>
                </div>
                <button
                    onClick={() => setOrderSuccess(null)}
                    className="px-8 py-4 bg-secondary text-secondary-foreground font-black rounded-2xl hover:bg-secondary/80 transition-colors"
                >
                    Fermer
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-inter pb-32">
            <Head title={type === 'room_service' ? `Room Service - ${room.room_number}` : `Restaurant Menu - Table ${table.table_number}`} />

            {/* Header */}
            <div className="bg-white px-6 pt-12 pb-8 rounded-b-[2.5rem] shadow-sm border-b border-slate-100 sticky top-0 z-50">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-black tracking-tight uppercase">
                            {booking ? `Bonjour, ${booking.client?.first_name}` : 'Bienvenue'}
                        </h1>
                        <p className="text-slate-500 text-sm font-bold opacity-70">
                            {type === 'room_service' ? `Chambre ${room.room_number}` : `Table ${table.table_number}`} • Menu Digital
                        </p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <Utensils size={24} />
                    </div>
                </div>

                {/* Categories */}
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    {menu.map((cat: any) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={cn(
                                "px-6 py-3 rounded-2xl whitespace-nowrap font-black transition-all text-xs uppercase tracking-widest",
                                activeCategory === cat.id
                                    ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                                    : "bg-slate-100 text-slate-500"
                            )}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Menu Items */}
            <div className="p-6 space-y-8 max-w-3xl mx-auto">
                {menu.filter((c: any) => c.id === activeCategory).map((category: any) => (
                    <div key={category.id} className="space-y-4">
                        <div className="grid grid-cols-1 gap-6">
                            {category.items.map((item: any) => {
                                const cartItem = cart.find(i => i.id === item.id);
                                return (
                                    <div key={item.id} className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-100 flex gap-6 hover:shadow-md transition-shadow group">
                                        <div className="w-28 h-28 rounded-3xl bg-slate-100 overflow-hidden flex-shrink-0 relative">
                                            {item.image_url ? (
                                                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                    <Utensils size={32} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 py-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="font-black text-slate-800 text-lg tracking-tight uppercase">{item.name}</h3>
                                                <p className="font-black text-primary text-xl">${item.price}</p>
                                            </div>
                                            <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed font-medium">
                                                {item.description}
                                            </p>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                                                    <Loader2 size={12} className="animate-spin" /> {item.preparation_time} MIN
                                                </div>

                                                {cartItem ? (
                                                    <div className="flex items-center gap-4 bg-slate-100 rounded-2xl px-3 py-1.5">
                                                        <button onClick={() => removeFromCart(item)} className="p-1 rounded-lg bg-white shadow-sm text-primary hover:scale-110 transition-transform">
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="font-black text-sm min-w-[1rem] text-center">{cartItem.quantity}</span>
                                                        <button onClick={() => addToCart(item)} className="p-1 rounded-lg bg-primary shadow-sm text-white hover:scale-110 transition-transform">
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => addToCart(item)}
                                                        className="px-5 py-2.5 rounded-2xl bg-secondary/50 text-secondary-foreground font-black text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                                                    >
                                                        Ajouter
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Cart Summary Float */}
            {cart.length > 0 && (
                <div className="fixed bottom-8 left-6 right-6 z-[60] max-w-xl mx-auto">
                    <button
                        onClick={() => setIsCheckingOut(true)}
                        className="w-full bg-primary p-5 rounded-[2rem] shadow-2xl shadow-primary/40 flex justify-between items-center transform transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <div className="flex items-center gap-4 text-white">
                            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-black text-lg">
                                {cart.reduce((acc, i) => acc + i.quantity, 0)}
                            </div>
                            <div className="text-left">
                                <p className="font-black uppercase tracking-widest text-xs">Mon Panier</p>
                                <p className="text-sm font-bold opacity-80">Finaliser la commande</p>
                            </div>
                        </div>
                        <p className="text-2xl font-black text-white">${total.toFixed(2)}</p>
                    </button>
                </div>
            )}

            {/* Checkout Modal Overlay */}
            {isCheckingOut && (
                <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setIsCheckingOut(false)} />
                    <div className="relative w-full max-w-lg bg-white rounded-t-[3rem] sm:rounded-[3rem] p-8 sm:p-10 shadow-2xl animate-in slide-in-from-bottom duration-500">
                        <button
                            onClick={() => setIsCheckingOut(false)}
                            className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <h2 className="text-3xl font-black tracking-tighter mb-8 uppercase">Récapitulatif</h2>

                        <div className="space-y-6 mb-10 max-h-[40vh] overflow-y-auto pr-2 no-scrollbar">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center font-black">
                                            {item.quantity}x
                                        </div>
                                        <div>
                                            <p className="font-black text-xs uppercase tracking-widest">{item.name}</p>
                                            <p className="text-xs text-slate-500 font-bold">${item.price} unité</p>
                                        </div>
                                    </div>
                                    <p className="font-black">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-4 mb-10">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Instructions spéciales</label>
                            <textarea
                                value={specialInstructions}
                                onChange={e => setSpecialInstructions(e.target.value)}
                                className="w-full p-6 rounded-3xl bg-slate-50 border-transparent focus:ring-primary focus:border-primary font-bold text-sm min-h-[100px]"
                                placeholder="Allergies, cuisson, etc..."
                            />
                        </div>

                        <div className="flex justify-between items-center mb-8 px-2">
                            <span className="text-xl font-black tracking-tighter">TOTAL</span>
                            <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={isSubmitting}
                            className="w-full py-6 bg-primary text-primary-foreground font-black rounded-[2rem] shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <Loader2 size={24} className="animate-spin" />
                            ) : (
                                <>
                                    COMMANDER MAINTENANT
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
