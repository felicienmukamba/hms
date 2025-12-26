import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Package, Plus, Search, Tag, Hash, Trash2, Edit2, AlertTriangle, Truck, History, Box } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface InventoryItem {
    id: number;
    category_id: number;
    name: string;
    sku: string;
    description: string;
    quantity_in_stock: number;
    minimum_stock_level: number;
    unit: string;
    unit_cost: string;
    category?: {
        id: number;
        name: string;
    };
}

interface Category {
    id: number;
    name: string;
}

export default function InventoryItems({ auth, items, categories, filters }: PageProps<{ items: InventoryItem[], categories: Category[], filters: { search?: string, category_id?: string } }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
    const [search, setSearch] = useState(filters.search || '');

    const { data, setData, post, patch, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        category_id: categories[0]?.id || 0,
        name: '',
        sku: '',
        description: '',
        quantity_in_stock: 0,
        minimum_stock_level: 5,
        unit: 'pc',
        unit_cost: '0',
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search !== filters.search) {
                router.get(route('inventory-items.index'), { ...filters, search }, { preserveState: true, replace: true });
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [search]);

    const openCreateModal = () => {
        reset();
        clearErrors();
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const openEditModal = (item: InventoryItem) => {
        setEditingItem(item);
        setData({
            category_id: item.category_id,
            name: item.name,
            sku: item.sku,
            description: item.description || '',
            quantity_in_stock: item.quantity_in_stock,
            minimum_stock_level: item.minimum_stock_level,
            unit: item.unit,
            unit_cost: item.unit_cost,
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingItem) {
            patch(route('inventory-items.update', editingItem.id), {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post(route('inventory-items.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const deleteItem = (id: number) => {
        if (confirm('Supprimer cet article du stock ?')) {
            destroy(route('inventory-items.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2">Gestion des Articles</h1>
                        <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs translate-x-1">Supply Chain Management</p>
                    </div>

                    <Link
                        href={route('inventory-items.create')}
                        className="inline-flex items-center px-8 py-5 bg-indigo-600 text-white font-black rounded-3xl hover:bg-indigo-700 shadow-2xl shadow-indigo-500/10 transition-all hover:scale-105 active:scale-95"
                    >
                        <Plus size={24} className="mr-2" />
                        Ajouter au Stock
                    </Link>
                </div>
            }
        >
            <Head title="Articles d'Inventaire" />

            <div className="max-w-7xl mx-auto">

                {/* Filters */}
                <div className="mb-10 flex flex-col md:flex-row gap-4 items-center max-w-2xl">
                    <div className="relative flex-1 group w-full">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-indigo-500 transition-colors" size={20} />
                        <input
                            type="text"
                            placeholder="Rechercher par nom ou SKU..."
                            className="w-full pl-16 pr-6 py-5 bg-white border-2 border-gray-50 rounded-3xl shadow-sm focus:ring-0 focus:border-indigo-100 transition-all outline-none font-medium"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {items.map((item) => (
                        <div key={item.id} className="group relative bg-white border border-gray-50 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-500">
                            {item.quantity_in_stock <= item.minimum_stock_level && (
                                <div className="absolute top-6 right-6 p-2 bg-rose-50 text-rose-600 rounded-xl animate-pulse">
                                    <AlertTriangle size={20} />
                                </div>
                            )}

                            <div className="mb-6">
                                <span className="inline-block px-4 py-1.5 bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-full mb-3">
                                    {item.category?.name || 'Général'}
                                </span>
                                <Link href={route('inventory-items.show', item.id)}>
                                    <h3 className="text-xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors">{item.name}</h3>
                                </Link>
                                <p className="text-xs font-mono text-gray-400 mt-1">SKU: {item.sku}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-gray-50/50 p-4 rounded-2xl">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Stock</p>
                                    <p className={cn("text-2xl font-black", item.quantity_in_stock <= item.minimum_stock_level ? "text-rose-500" : "text-gray-900")}>
                                        {item.quantity_in_stock}
                                        <span className="text-xs ml-1 opacity-50 font-medium">{item.unit}</span>
                                    </p>
                                </div>
                                <div className="bg-gray-50/50 p-4 rounded-2xl">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Coût Unit.</p>
                                    <p className="text-2xl font-black text-gray-900">
                                        ${item.unit_cost}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Link
                                    href={route('inventory-items.show', item.id)}
                                    className="flex-1 py-4 bg-gray-50 hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 font-bold rounded-2xl transition-all text-center"
                                >
                                    Détails
                                </Link>
                                <Link
                                    href={route('inventory-items.edit', item.id)}
                                    className="px-5 py-4 bg-gray-50 hover:bg-indigo-50 text-gray-300 hover:text-indigo-600 rounded-2xl transition-all"
                                >
                                    <Edit2 size={20} />
                                </Link>
                                <button onClick={() => deleteItem(item.id)} className="px-5 py-4 bg-gray-50 hover:bg-rose-50 text-gray-300 hover:text-rose-600 rounded-2xl transition-all">
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {items.length === 0 && (
                    <div className="text-center py-32 bg-gray-50/50 rounded-[4rem] border-2 border-dashed border-gray-100">
                        <Box size={64} className="mx-auto text-gray-200 mb-6" />
                        <h3 className="text-2xl font-black text-gray-900">Catalogue Vide</h3>
                        <p className="text-gray-400">Aucun article ne correspond à vos critères.</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="2xl">
                <form onSubmit={submit} className="p-10">
                    <h2 className="text-3xl font-black mb-10 text-gray-900">
                        {editingItem ? 'Fiche Article' : 'Enregistrer un Article'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="md:col-span-2">
                            <InputLabel htmlFor="name" value="Désignation de l'article" />
                            <TextInput
                                id="name"
                                className="mt-2 block w-full py-4 px-6 rounded-2xl"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="sku" value="Code SKU / Barre" />
                            <TextInput
                                id="sku"
                                className="mt-2 block w-full py-4 px-6 rounded-2xl"
                                value={data.sku}
                                onChange={(e) => setData('sku', e.target.value)}
                                required
                            />
                            <InputError message={errors.sku} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="category_id" value="Catégorie Logistique" />
                            <select
                                id="category_id"
                                className="mt-2 block w-full border-2 border-gray-50 focus:border-indigo-100 focus:ring-0 rounded-2xl bg-gray-50 p-4 text-sm font-bold"
                                value={data.category_id}
                                onChange={(e) => setData('category_id', parseInt(e.target.value))}
                                required
                            >
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="bg-gray-50/50 p-6 rounded-3xl border-2 border-gray-100 flex flex-col gap-4">
                            <div>
                                <InputLabel htmlFor="quantity_in_stock" value="Stock Actuel" />
                                <TextInput
                                    id="quantity_in_stock"
                                    type="number"
                                    className="mt-1 block w-full border-transparent bg-white shadow-none"
                                    value={data.quantity_in_stock}
                                    onChange={(e) => setData('quantity_in_stock', parseInt(e.target.value))}
                                    required
                                />
                            </div>
                            <div>
                                <InputLabel htmlFor="minimum_stock_level" value="Seuil d'Alerte" />
                                <TextInput
                                    id="minimum_stock_level"
                                    type="number"
                                    className="mt-1 block w-full border-transparent bg-white shadow-none"
                                    value={data.minimum_stock_level}
                                    onChange={(e) => setData('minimum_stock_level', parseInt(e.target.value))}
                                    required
                                />
                            </div>
                        </div>

                        <div className="bg-gray-50/50 p-6 rounded-3xl border-2 border-gray-100 flex flex-col gap-4">
                            <div>
                                <InputLabel htmlFor="unit" value="Unité de mesure" />
                                <TextInput
                                    id="unit"
                                    className="mt-1 block w-full border-transparent bg-white shadow-none"
                                    value={data.unit}
                                    onChange={(e) => setData('unit', e.target.value)}
                                    placeholder="ex: bouteille, pc, kg"
                                    required
                                />
                            </div>
                            <div>
                                <InputLabel htmlFor="unit_cost" value="Coût Unitaire ($)" />
                                <TextInput
                                    id="unit_cost"
                                    type="number"
                                    step="0.01"
                                    className="mt-1 block w-full border-transparent bg-white shadow-none"
                                    value={data.unit_cost}
                                    onChange={(e) => setData('unit_cost', e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <InputLabel htmlFor="description" value="Notes additionnelles" />
                            <textarea
                                id="description"
                                className="mt-2 block w-full border-gray-100 focus:border-indigo-500 focus:ring-0 rounded-3xl bg-gray-50 p-6 text-sm"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="mt-12 flex justify-end gap-4">
                        <SecondaryButton onClick={() => setIsModalOpen(false)} className="rounded-2xl px-8">
                            Annuler
                        </SecondaryButton>
                        <PrimaryButton disabled={processing} className="rounded-2xl px-12 py-5 bg-indigo-600">
                            {editingItem ? 'Valider les modifications' : 'Effectuer l\'entrée en stock'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
