import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { ChevronLeft, Edit, Package, Hash, Tag, Truck, AlertTriangle, History, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface Props {
    item: {
        id: number;
        name: string;
        sku: string;
        description: string;
        quantity_in_stock: number;
        minimum_stock_level: number;
        unit: string;
        unit_cost: number;
        category: {
            name: string;
        };
        stock_movements?: any[];
    };
}

export default function Show({ item }: Props) {
    const isLowStock = item.quantity_in_stock <= item.minimum_stock_level;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href={route('inventory-items.index')}
                            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                        >
                            <ChevronLeft size={20} />
                        </Link>
                        <h2 className="font-semibold text-xl text-white leading-tight">
                            Détails de l'Article en Stock
                        </h2>
                    </div>
                    <Link
                        href={route('inventory-items.edit', item.id)}
                        className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-all shadow-lg shadow-amber-900/20"
                    >
                        <Edit size={16} />
                        Modifier l'Article
                    </Link>
                </div>
            }
        >
            <Head title={`Stock : ${item.name}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-8">
                    {/* Main Info Blocks */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Summary Card */}
                        <div className="md:col-span-1 space-y-6">
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8">
                                <div className="text-center mb-10">
                                    <div className="w-24 h-24 bg-amber-600/20 rounded-[2rem] flex items-center justify-center text-amber-400 mx-auto mb-6 shadow-inner">
                                        <Package size={48} />
                                    </div>
                                    <h3 className="text-2xl font-black text-white mb-2">{item.name}</h3>
                                    <p className="text-amber-400/60 font-mono text-xs tracking-widest uppercase">{item.sku}</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm py-3 border-b border-white/5">
                                        <span className="text-white/40 flex items-center gap-2"><Tag size={14} /> Catégorie</span>
                                        <span className="text-white font-bold">{item.category.name}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm py-3 border-b border-white/5">
                                        <span className="text-white/40 flex items-center gap-2"><Hash size={14} /> Unité</span>
                                        <span className="text-white font-bold capitalize">{item.unit}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm py-3 border-b border-white/5">
                                        <span className="text-white/40 flex items-center gap-2"><Truck size={14} /> Coût Unitaire</span>
                                        <span className="text-emerald-400 font-black">${item.unit_cost.toLocaleString()}</span>
                                    </div>
                                </div>

                                {isLowStock && (
                                    <div className="mt-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-4">
                                        <div className="p-2 bg-rose-500/20 rounded-lg text-rose-400">
                                            <AlertTriangle size={20} />
                                        </div>
                                        <div>
                                            <p className="text-rose-400 text-xs font-black uppercase tracking-wider">Alerte Stock</p>
                                            <p className="text-white/60 text-xs mt-0.5">Niveau inférieur au seuil de sécurité.</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Detailed Stats & History */}
                        <div className="md:col-span-2 space-y-8">
                            {/* Stock Status Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex items-center justify-between">
                                    <div>
                                        <p className="text-white/40 text-xs font-black uppercase tracking-widest mb-1">Stock Actuel</p>
                                        <p className={`text-4xl font-black ${isLowStock ? 'text-rose-500' : 'text-white'}`}>{item.quantity_in_stock}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-3xl">
                                        <ArrowDownLeft size={32} className="text-emerald-400" />
                                    </div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 flex items-center justify-between">
                                    <div>
                                        <p className="text-white/40 text-xs font-black uppercase tracking-widest mb-1">Valeur Totale</p>
                                        <p className="text-4xl font-black text-white">${(item.quantity_in_stock * item.unit_cost).toLocaleString()}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-3xl">
                                        <ArrowUpRight size={32} className="text-indigo-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Description Block */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8">
                                <h4 className="text-lg font-black text-white mb-4">Description de l'Article</h4>
                                <p className="text-white/60 leading-relaxed italic">
                                    {item.description || "Aucune description détaillée n'a été saisie pour cet article. Utilisez le bouton d'édition pour ajouter des informations sur l'utilisation ou les fournisseurs."}
                                </p>
                            </div>

                            {/* Stock Movements Placeholder (Future Feature) */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 opacity-50 grayscale hover:opacity-100 transition-all hover:grayscale-0">
                                <div className="flex items-center justify-between mb-8">
                                    <h4 className="text-lg font-black text-white flex items-center gap-3">
                                        <History size={20} className="text-amber-400" />
                                        Mouvements de Stock Récents
                                    </h4>
                                    <span className="text-[10px] bg-white/10 text-white/40 px-3 py-1 rounded-full uppercase font-black tracking-widest">Fonctionnalité à venir</span>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 rounded-3xl border border-white/5 bg-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                                                <ArrowUpRight size={18} />
                                            </div>
                                            <div>
                                                <p className="text-white text-sm font-bold">Réception Fournisseur</p>
                                                <p className="text-white/30 text-[10px]">23 Oct 2023 • Par Admin</p>
                                            </div>
                                        </div>
                                        <span className="text-emerald-400 font-bold">+50</span>
                                    </div>
                                    <div className="flex items-center justify-between p-4 rounded-3xl border border-white/5 bg-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
                                                <ArrowDownLeft size={18} />
                                            </div>
                                            <div>
                                                <p className="text-white text-sm font-bold">Sortie (Usage Interne)</p>
                                                <p className="text-white/30 text-[10px]">21 Oct 2023 • Par Staff</p>
                                            </div>
                                        </div>
                                        <span className="text-rose-400 font-bold">-12</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
