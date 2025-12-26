import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Package, Plus, Trash2, Edit2, Archive, BarChart3, Layers, Folder } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface Category {
    id: number;
    name: string;
    description: string;
    items_count: number;
}

export default function InventoryCategories({ auth, categories }: PageProps<{ categories: Category[] }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    const { data, setData, post, patch, delete: destroy, processing, errors, reset, clearErrors } = useForm({
        name: '',
        description: '',
    });

    const openCreateModal = () => {
        reset();
        clearErrors();
        setEditingCategory(null);
        setIsModalOpen(true);
    };

    const openEditModal = (category: Category) => {
        setEditingCategory(category);
        setData({
            name: category.name,
            description: category.description || '',
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingCategory) {
            patch(route('inventory-categories.update', editingCategory.id), {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post(route('inventory-categories.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const deleteCategory = (id: number) => {
        if (confirm('Voulez-vous supprimer cette catégorie ?')) {
            destroy(route('inventory-categories.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2">Structure du Stock</h1>
                        <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs translate-x-1">Inventory Architecture</p>
                    </div>

                    <Link
                        href={route('inventory-categories.create')}
                        className="inline-flex items-center px-8 py-5 bg-amber-600 text-white font-black rounded-3xl hover:bg-amber-700 shadow-2xl shadow-amber-500/10 transition-all hover:scale-105 active:scale-95"
                    >
                        <Plus size={24} className="mr-2" />
                        Nouvelle Catégorie
                    </Link>
                </div>
            }
        >
            <Head title="Catégories d'Inventaire" />

            <div className="max-w-7xl mx-auto">

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {categories.map((category) => (
                        <div key={category.id} className="group relative bg-white border border-gray-50 rounded-[2.5rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-500">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-5 bg-amber-50 text-amber-600 rounded-3xl">
                                    <Folder size={32} />
                                </div>
                                <div className="flex gap-2">
                                    <Link
                                        href={route('inventory-categories.edit', category.id)}
                                        className="p-3 bg-gray-50 text-gray-300 hover:text-amber-600 hover:bg-amber-50 rounded-2xl transition-all"
                                    >
                                        <Edit2 size={18} />
                                    </Link>
                                    <button
                                        onClick={() => deleteCategory(category.id)}
                                        className="p-3 bg-gray-50 text-gray-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            <Link href={route('inventory-categories.edit', category.id)}>
                                <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-amber-600 transition-colors">{category.name}</h3>
                            </Link>

                            <div className="bg-gray-50/50 rounded-2xl p-4 mb-6">
                                <p className="text-sm text-gray-500 italic leading-relaxed line-clamp-2">
                                    {category.description || "Aucune description pour cette catégorie d'inventaire."}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                <Package size={14} />
                                <span>{category.items_count || 0} Articles actifs</span>
                            </div>
                        </div>
                    ))}
                </div>

                {categories.length === 0 && (
                    <div className="text-center py-32 bg-gray-50/50 rounded-[4rem] border-2 border-dashed border-gray-100">
                        <Package size={64} className="mx-auto text-gray-200 mb-6" />
                        <h3 className="text-2xl font-black text-gray-900 mb-2">Pas de catégories</h3>
                        <p className="text-gray-400">Commencez par créer une structure pour votre inventaire.</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} maxWidth="xl">
                <form onSubmit={submit} className="p-10">
                    <h2 className="text-3xl font-black mb-10 text-gray-900">
                        {editingCategory ? 'Éditer la Catégorie' : 'Définir une Catégorie'}
                    </h2>

                    <div className="space-y-8">
                        <div>
                            <InputLabel htmlFor="name" value="Nom du groupe de produits" />
                            <TextInput
                                id="name"
                                className="mt-2 block w-full py-4 px-6 text-lg rounded-3xl"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="description" value="Description / Usage" />
                            <textarea
                                id="description"
                                className="mt-2 block w-full border-gray-100 focus:border-indigo-500 focus:ring-indigo-500 rounded-3xl bg-gray-50 p-6 text-base"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={4}
                            />
                            <InputError message={errors.description} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-12 flex justify-end gap-4">
                        <SecondaryButton onClick={() => setIsModalOpen(false)} className="rounded-2xl px-8">
                            Fermer
                        </SecondaryButton>
                        <PrimaryButton disabled={processing} className="rounded-2xl px-12 py-4 bg-gray-900">
                            {editingCategory ? 'Sauvegarder' : 'Créer maintenant'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
