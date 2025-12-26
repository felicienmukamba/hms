import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Utensils, Info, ShoppingCart, Plus, Minus, Search } from 'lucide-react';

export default function PublicMenu({ room, menu, booking }: any) {
    const [cart, setCart] = useState<any[]>([]);
    const [activeCategory, setActiveCategory] = useState(menu[0]?.id);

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

    return (
        <div className="min-h-screen bg-slate-50 font-outfit pb-32">
            <Head title={`Menu - Chambre ${room.room_number}`} />

            {/* Header */}
            <div className="bg-white px-6 pt-12 pb-8 rounded-b-[2.5rem] shadow-sm border-b border-slate-100 sticky top-0 z-50">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Bonjour, {booking.client?.first_name}</h1>
                        <p className="text-slate-500 text-sm">Chambre {room.room_number} • Menu Digital</p>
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
                            className={`px-6 py-3 rounded-2xl whitespace-nowrap font-bold transition-all ${activeCategory === cat.id ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' : 'bg-slate-100 text-slate-600'}`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Menu Items */}
            <div className="p-6 space-y-8">
                {menu.filter((c: any) => c.id === activeCategory).map((category: any) => (
                    <div key={category.id} className="space-y-4">
                        <div className="grid grid-cols-1 gap-4">
                            {category.items.map((item: any) => {
                                const cartItem = cart.find(i => i.id === item.id);
                                return (
                                    <div key={item.id} className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 flex gap-4 hover:shadow-md transition-shadow">
                                        <div className="w-24 h-24 rounded-2xl bg-slate-100 overflow-hidden flex-shrink-0">
                                            {item.image_url ? (
                                                <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-slate-300">
                                                    <Utensils size={32} />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 py-1">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="font-bold text-slate-800">{item.name}</h3>
                                                <p className="font-bold text-primary">${item.price}</p>
                                            </div>
                                            <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                                                {item.description}
                                            </p>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                                    <Info size={12} /> {item.preparation_time} min
                                                </div>

                                                {cartItem ? (
                                                    <div className="flex items-center gap-3 bg-slate-100 rounded-full px-2 py-1">
                                                        <button onClick={() => removeFromCart(item)} className="p-1.5 rounded-full bg-white shadow-sm text-primary hover:scale-110 active:scale-95 transition-transform">
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="font-bold text-sm min-w-[1rem] text-center">{cartItem.quantity}</span>
                                                        <button onClick={() => addToCart(item)} className="p-1.5 rounded-full bg-primary shadow-sm text-white hover:scale-110 active:scale-95 transition-transform">
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => addToCart(item)}
                                                        className="p-2.5 rounded-2xl bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all scale-110"
                                                    >
                                                        <Plus size={16} />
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

            {/* Footer / Cart Summary */}
            {cart.length > 0 && (
                <div className="fixed bottom-8 left-6 right-6 z-[60]">
                    <button className="w-full bg-primary p-5 rounded-3xl shadow-2xl shadow-primary/40 flex justify-between items-center transform transition-transform hover:scale-[1.02] active:scale-[0.98]">
                        <div className="flex items-center gap-4 text-white">
                            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold">
                                {cart.reduce((acc, i) => acc + i.quantity, 0)}
                            </div>
                            <div className="text-left">
                                <p className="font-bold">Voir mon panier</p>
                                <p className="text-xs text-white/70">Prêt pour commande</p>
                            </div>
                        </div>
                        <p className="text-xl font-bold text-white">${total.toFixed(2)}</p>
                    </button>
                </div>
            )}
        </div>
    );
}
