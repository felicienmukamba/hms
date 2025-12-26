import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Layout } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        capacity: '2',
        base_price: '0',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('room-types.store'));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('room-types.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <Layout className="text-emerald-400" />
                        Nouvelle Catégorie de Chambre
                    </h2>
                </div>
            }
        >
            <Head title="Nouveau Type de Chambre" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="name" value="Nom de la Catégorie (ex: Suite Junior, Double Deluxe)" className="text-white/70" />
                                    <TextInput
                                        id="name"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.name} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="capacity" value="Capacité Standard (personnes)" className="text-white/70" />
                                    <TextInput
                                        id="capacity"
                                        type="number"
                                        min="1"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500"
                                        value={data.capacity}
                                        onChange={(e) => setData('capacity', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.capacity} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="base_price" value="Tarif de Base par Nuit ($)" className="text-white/70" />
                                    <TextInput
                                        id="base_price"
                                        type="number"
                                        step="0.01"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500"
                                        value={data.base_price}
                                        onChange={(e) => setData('base_price', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.base_price} className="mt-2" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="description" value="Description & Services Inclus" className="text-white/70" />
                                <textarea
                                    id="description"
                                    className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-emerald-500 focus:ring-emerald-500 rounded-md shadow-sm"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                />
                                <InputError message={errors.description} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t border-white/10 pt-6">
                                <Link
                                    href={route('room-types.index')}
                                    className="mr-4 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-emerald-600 hover:bg-emerald-700 h-11 px-8" disabled={processing}>
                                    <Save size={18} className="mr-2" />
                                    Créer le Type
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
