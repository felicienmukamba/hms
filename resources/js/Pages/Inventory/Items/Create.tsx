import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Package } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

interface Props {
    categories: { id: number; name: string }[];
}

export default function Create({ categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        name: '',
        sku: '',
        description: '',
        quantity_in_stock: '0',
        minimum_stock_level: '10',
        unit: 'pcs',
        unit_cost: '0',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('inventory-items.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('inventory-items.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <Package className="text-amber-400" />
                        Nouvel Article d'Inventaire
                    </h2>
                </div>
            }
        >
            <Head title="Nouvel Article" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="name" value="Nom de l'Article" className="text-white/70" />
                                    <TextInput
                                        id="name"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="sku" value="Code SKU / Référence" className="text-white/70" />
                                    <TextInput
                                        id="sku"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500"
                                        value={data.sku}
                                        onChange={(e) => setData('sku', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.sku} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="category_id" value="Catégorie" className="text-white/70" />
                                    <select
                                        id="category_id"
                                        className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500 rounded-md shadow-sm"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        required
                                    >
                                        <option value="">Sélectionner une catégorie</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                    <InputError message={errors.category_id} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="unit" value="Unité (ex: pcs, kg, litre)" className="text-white/70" />
                                    <TextInput
                                        id="unit"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500"
                                        value={data.unit}
                                        onChange={(e) => setData('unit', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <InputLabel htmlFor="quantity_in_stock" value="Stock Actuel" className="text-white/70" />
                                    <TextInput
                                        id="quantity_in_stock"
                                        type="number"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500"
                                        value={data.quantity_in_stock}
                                        onChange={(e) => setData('quantity_in_stock', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="minimum_stock_level" value="Seuil d'Alerte" className="text-white/70" />
                                    <TextInput
                                        id="minimum_stock_level"
                                        type="number"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500"
                                        value={data.minimum_stock_level}
                                        onChange={(e) => setData('minimum_stock_level', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="unit_cost" value="Coût Unitaire ($)" className="text-white/70" />
                                    <TextInput
                                        id="unit_cost"
                                        type="number"
                                        step="0.01"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500"
                                        value={data.unit_cost}
                                        onChange={(e) => setData('unit_cost', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="description" value="Description / Utilisation" className="text-white/70" />
                                <textarea
                                    id="description"
                                    className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500 rounded-md shadow-sm"
                                    rows={3}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                />
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t border-white/10 pt-6">
                                <Link
                                    href={route('inventory-items.index')}
                                    className="mr-4 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-amber-600 hover:bg-amber-700 h-11 px-8" disabled={processing}>
                                    <Save size={18} className="mr-2" />
                                    Ajouter au Stock
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
