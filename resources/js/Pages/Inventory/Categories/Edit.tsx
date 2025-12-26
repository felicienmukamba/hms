import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Tag } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

interface Props {
    category: {
        id: number;
        name: string;
        description: string;
    };
}

export default function Edit({ category }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        name: category.name,
        description: category.description || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('inventory-categories.update', category.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('inventory-categories.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <Tag className="text-amber-400" />
                        Modifier Catégorie : {category.name}
                    </h2>
                </div>
            }
        >
            <Head title={`Modifier ${category.name}`} />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel htmlFor="name" value="Nom de la Catégorie" className="text-white/70" />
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
                                <InputLabel htmlFor="description" value="Description" className="text-white/70" />
                                <textarea
                                    id="description"
                                    className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-amber-500 focus:ring-amber-500 rounded-md shadow-sm"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                />
                                <InputError message={errors.description} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t border-white/10 pt-6">
                                <Link
                                    href={route('inventory-categories.index')}
                                    className="mr-4 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-amber-600 hover:bg-amber-700 h-11 px-8" disabled={processing}>
                                    <Save size={18} className="mr-2" />
                                    Mettre à jour
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
