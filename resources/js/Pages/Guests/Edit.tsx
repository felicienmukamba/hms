import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, User as UserIcon } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

interface Props {
    guest: {
        id: number;
        first_name: string;
        last_name: string;
        email: string;
        phone: string;
        identity_type: string;
        identity_number: string;
        nationality: string;
        date_of_birth: string;
    };
}

export default function Edit({ guest }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        first_name: guest.first_name,
        last_name: guest.last_name,
        email: guest.email || '',
        phone: guest.phone,
        identity_type: guest.identity_type,
        identity_number: guest.identity_number,
        nationality: guest.nationality || '',
        date_of_birth: guest.date_of_birth || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('guests.update', guest.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('guests.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <UserIcon className="text-indigo-400" />
                        Modifier : {guest.first_name} {guest.last_name}
                    </h2>
                </div>
            }
        >
            <Head title={`Modifier ${guest.first_name}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="first_name" value="Prénom" className="text-white/70" />
                                    <TextInput
                                        id="first_name"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.first_name}
                                        onChange={(e) => setData('first_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.first_name} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="last_name" value="Nom" className="text-white/70" />
                                    <TextInput
                                        id="last_name"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.last_name}
                                        onChange={(e) => setData('last_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.last_name} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="email" value="Email" className="text-white/70" />
                                    <TextInput
                                        id="email"
                                        type="email"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                    />
                                    <InputError message={errors.email} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="phone" value="Téléphone" className="text-white/70" />
                                    <TextInput
                                        id="phone"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.phone} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="identity_type" value="Type d'Identité" className="text-white/70" />
                                    <select
                                        id="identity_type"
                                        className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                        value={data.identity_type}
                                        onChange={(e) => setData('identity_type', e.target.value)}
                                        required
                                    >
                                        <option value="passport">Passeport</option>
                                        <option value="id_card">Carte d'Identité</option>
                                        <option value="driver_license">Permis de Conduire</option>
                                    </select>
                                    <InputError message={errors.identity_type} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="identity_number" value="Numéro d'Identité" className="text-white/70" />
                                    <TextInput
                                        id="identity_number"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.identity_number}
                                        onChange={(e) => setData('identity_number', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.identity_number} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="nationality" value="Nationalité" className="text-white/70" />
                                    <TextInput
                                        id="nationality"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.nationality}
                                        onChange={(e) => setData('nationality', e.target.value)}
                                    />
                                    <InputError message={errors.nationality} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="date_of_birth" value="Date de Naissance" className="text-white/70" />
                                    <TextInput
                                        id="date_of_birth"
                                        type="date"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.date_of_birth}
                                        onChange={(e) => setData('date_of_birth', e.target.value)}
                                    />
                                    <InputError message={errors.date_of_birth} className="mt-2" />
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t border-white/10 pt-6">
                                <Link
                                    href={route('guests.index')}
                                    className="mr-4 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-indigo-600 hover:bg-indigo-700 h-11 px-8" disabled={processing}>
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
