import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ChevronLeft, Save, Building2 } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

interface Props {
    partner: {
        id: number;
        company_name: string;
        tax_id: string;
        email: string;
        phone: string;
        billing_address: string;
        credit_limit: number;
        billing_cycle: string;
        payment_terms_days: number;
        contact_person_name: string;
        contact_person_phone: string;
        status: string;
    };
}

export default function Edit({ partner }: Props) {
    const { data, setData, patch, processing, errors } = useForm({
        company_name: partner.company_name,
        tax_id: partner.tax_id || '',
        email: partner.email,
        phone: partner.phone,
        billing_address: partner.billing_address,
        credit_limit: partner.credit_limit.toString(),
        billing_cycle: partner.billing_cycle,
        payment_terms_days: partner.payment_terms_days.toString(),
        contact_person_name: partner.contact_person_name || '',
        contact_person_phone: partner.contact_person_phone || '',
        status: partner.status,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('corporate-partners.update', partner.id));
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link
                        href={route('corporate-partners.index')}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                    >
                        <ChevronLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-white leading-tight flex items-center gap-3">
                        <Building2 className="text-indigo-400" />
                        Modifier Partenaire : {partner.company_name}
                    </h2>
                </div>
            }
        >
            <Head title={`Modifier ${partner.company_name}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl sm:rounded-2xl p-8">
                        <form onSubmit={submit} className="space-y-8">
                            {/* Status and Company Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2 flex justify-end">
                                    <div className="w-48">
                                        <InputLabel htmlFor="status" value="Statut du Compte" className="text-white/70" />
                                        <select
                                            id="status"
                                            className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                        >
                                            <option value="active">Actif</option>
                                            <option value="suspended">Suspendu</option>
                                            <option value="inactive">Inactif</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <InputLabel htmlFor="company_name" value="Nom de l'Entreprise" className="text-white/70" />
                                    <TextInput
                                        id="company_name"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.company_name}
                                        onChange={(e) => setData('company_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.company_name} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="tax_id" value="N° de TVA / SIRET" className="text-white/70" />
                                    <TextInput
                                        id="tax_id"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                        value={data.tax_id}
                                        onChange={(e) => setData('tax_id', e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="billing_address" value="Adresse de Facturation" className="text-white/70" />
                                    <textarea
                                        id="billing_address"
                                        className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                        rows={2}
                                        value={data.billing_address}
                                        onChange={(e) => setData('billing_address', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Contact Person */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Contact Principal</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <InputLabel htmlFor="contact_person_name" value="Nom du Contact" className="text-white/70" />
                                        <TextInput
                                            id="contact_person_name"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                            value={data.contact_person_name}
                                            onChange={(e) => setData('contact_person_name', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="email" value="Email" className="text-white/70" />
                                        <TextInput
                                            id="email"
                                            type="email"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="phone" value="Téléphone Bureau" className="text-white/70" />
                                        <TextInput
                                            id="phone"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="contact_person_phone" value="Téléphone Mobile" className="text-white/70" />
                                        <TextInput
                                            id="contact_person_phone"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                            value={data.contact_person_phone}
                                            onChange={(e) => setData('contact_person_phone', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Billing Terms */}
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">Conditions de Facturation</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <InputLabel htmlFor="credit_limit" value="Limite de Crédit ($)" className="text-white/70" />
                                        <TextInput
                                            id="credit_limit"
                                            type="number"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                            value={data.credit_limit}
                                            onChange={(e) => setData('credit_limit', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="billing_cycle" value="Cycle de Facturation" className="text-white/70" />
                                        <select
                                            id="billing_cycle"
                                            className="mt-1 block w-full bg-slate-900 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                            value={data.billing_cycle}
                                            onChange={(e) => setData('billing_cycle', e.target.value)}
                                            required
                                        >
                                            <option value="weekly">Hebdomadaire</option>
                                            <option value="monthly">Mensuel</option>
                                        </select>
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="payment_terms_days" value="Délais de Paiement (jours)" className="text-white/70" />
                                        <TextInput
                                            id="payment_terms_days"
                                            type="number"
                                            className="mt-1 block w-full bg-white/5 border-white/10 text-white focus:border-indigo-500 focus:ring-indigo-500"
                                            value={data.payment_terms_days}
                                            onChange={(e) => setData('payment_terms_days', e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-8 border-t border-white/10 pt-6">
                                <Link
                                    href={route('corporate-partners.index')}
                                    className="mr-4 text-sm text-white/50 hover:text-white transition-colors"
                                >
                                    Annuler
                                </Link>
                                <PrimaryButton className="bg-indigo-600 hover:bg-indigo-700 h-11 px-8" disabled={processing}>
                                    <Save size={18} className="mr-2" />
                                    Mettre à jour le Partenaire
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
