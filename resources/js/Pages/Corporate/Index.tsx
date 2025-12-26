import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { User, Plus, Search, Mail, Phone, MapPin, Calendar, Trash2, Edit2, ShieldCheck, Globe, CreditCard, Building2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import SecondaryButton from '@/Components/SecondaryButton';
import PrimaryButton from '@/Components/PrimaryButton';

interface CorporatePartner {
    id: number;
    company_name: string;
    tax_id: string;
    email: string;
    phone: string;
    billing_address: string;
    credit_limit: string;
    current_balance: string;
    billing_cycle: 'weekly' | 'monthly';
    payment_terms_days: number;
    contact_person_name: string;
    contact_person_phone: string;
    status: 'active' | 'suspended' | 'inactive';
}

export default function CorporateIndex({ auth, partners }: PageProps<{ partners: { data: CorporatePartner[], links: any } }>) {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingPartner, setEditingPartner] = useState<CorporatePartner | null>(null);

    const { data, setData, post, patch, processing, errors, reset, clearErrors } = useForm({
        company_name: '',
        tax_id: '',
        email: '',
        phone: '',
        billing_address: '',
        credit_limit: '0',
        billing_cycle: 'monthly' as 'weekly' | 'monthly',
        payment_terms_days: 30,
        contact_person_name: '',
        contact_person_phone: '',
        status: 'active' as 'active' | 'suspended' | 'inactive',
    });

    const openCreateModal = () => {
        reset();
        clearErrors();
        setEditingPartner(null);
        setIsCreateModalOpen(true);
    };

    const openEditModal = (partner: CorporatePartner) => {
        setEditingPartner(partner);
        setData({
            company_name: partner.company_name,
            tax_id: partner.tax_id || '',
            email: partner.email,
            phone: partner.phone,
            billing_address: partner.billing_address,
            credit_limit: partner.credit_limit,
            billing_cycle: partner.billing_cycle,
            payment_terms_days: partner.payment_terms_days,
            contact_person_name: partner.contact_person_name || '',
            contact_person_phone: partner.contact_person_phone || '',
            status: partner.status,
        });
        setIsCreateModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingPartner) {
            patch(route('corporate-partners.update', editingPartner.id), {
                onSuccess: () => setIsCreateModalOpen(false),
            });
        } else {
            post(route('corporate-partners.store'), {
                onSuccess: () => {
                    setIsCreateModalOpen(false);
                    reset();
                },
            });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground mb-2">Partenaires Corporate</h1>
                        <p className="text-muted-foreground font-medium italic">
                            Gérez les relations B2B, les limites de crédit et les cycles de facturation.
                        </p>
                    </div>
                    <Link
                        href={route('corporate-partners.create')}
                        className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-500/10 transition-all active:scale-95 whitespace-nowrap"
                    >
                        <Plus size={20} className="mr-2" />
                        Nouveau Partenaire
                    </Link>
                </div>
            }
        >
            <Head title="Clients B2B" />

            <div className="max-w-7xl mx-auto">

                {/* Grid of Partners */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {partners.data.map((partner) => (
                        <div key={partner.id} className="group relative bg-white/60 backdrop-blur-xl border border-white p-6 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-4 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform">
                                    <Building2 size={24} />
                                </div>
                                <div className={cn(
                                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                                    partner.status === 'active' ? "bg-emerald-100 text-emerald-700" :
                                        partner.status === 'suspended' ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"
                                )}>
                                    {partner.status}
                                </div>
                            </div>

                            <Link href={route('corporate-partners.show', partner.id)}>
                                <h3 className="text-xl font-bold text-gray-900 mb-1 hover:text-indigo-600 transition-colors">{partner.company_name}</h3>
                            </Link>

                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                <MapPin size={14} className="mr-1" />
                                <span className="truncate">{partner.billing_address}</span>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Mail size={16} className="text-gray-400" />
                                    <span>{partner.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Phone size={16} className="text-gray-400" />
                                    <span>{partner.phone}</span>
                                </div>
                                <div className="pt-3 border-t border-gray-100 mt-3 grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Limite Crédit</p>
                                        <p className="text-lg font-black text-indigo-600">${parseFloat(partner.credit_limit).toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Balance</p>
                                        <p className="text-lg font-black text-gray-900">${parseFloat(partner.current_balance).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Link
                                    href={route('corporate-partners.show', partner.id)}
                                    className="flex-1 py-3 text-sm font-semibold bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors text-center"
                                >
                                    Profil
                                </Link>
                                <Link
                                    href={route('corporate-partners.edit', partner.id)}
                                    className="px-4 py-3 bg-white border border-gray-100 hover:bg-gray-50 rounded-xl transition-all"
                                >
                                    <Edit2 size={18} className="text-gray-400" />
                                </Link>
                                <Link
                                    href={route('bookings.index', { partner_id: partner.id })}
                                    className="px-4 py-3 bg-white border border-gray-100 hover:border-indigo-200 rounded-xl transition-all"
                                >
                                    <Calendar size={18} className="text-indigo-600" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {partners.data.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                        <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900">Aucun partenaire</h3>
                        <p className="text-gray-500">Commencez par ajouter votre premier client corporate.</p>
                    </div>
                )}
            </div>

            {/* Create/Edit Modal */}
            <Modal show={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} maxWidth="2xl">
                <form onSubmit={submit} className="p-8">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">
                        {editingPartner ? 'Modifier le Partenaire' : 'Nouveau Partenaire Corporate'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <InputLabel htmlFor="company_name" value="Nom de l'entreprise" />
                            <TextInput
                                id="company_name"
                                className="mt-1 block w-full"
                                value={data.company_name}
                                onChange={(e) => setData('company_name', e.target.value)}
                                required
                            />
                            <InputError message={errors.company_name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="email" value="Email pro" />
                            <TextInput
                                id="email"
                                type="email"
                                className="mt-1 block w-full"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="phone" value="Téléphone" />
                            <TextInput
                                id="phone"
                                className="mt-1 block w-full"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                required
                            />
                            <InputError message={errors.phone} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="credit_limit" value="Limite de crédit ($)" />
                            <TextInput
                                id="credit_limit"
                                type="number"
                                className="mt-1 block w-full"
                                value={data.credit_limit}
                                onChange={(e) => setData('credit_limit', e.target.value)}
                                required
                            />
                            <InputError message={errors.credit_limit} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="payment_terms_days" value="Termes de paiement (jours)" />
                            <TextInput
                                id="payment_terms_days"
                                type="number"
                                className="mt-1 block w-full"
                                value={data.payment_terms_days}
                                onChange={(e) => setData('payment_terms_days', parseInt(e.target.value))}
                                required
                            />
                            <InputError message={errors.payment_terms_days} className="mt-2" />
                        </div>

                        <div className="md:col-span-2">
                            <InputLabel htmlFor="billing_address" value="Adresse de facturation" />
                            <textarea
                                id="billing_address"
                                className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                value={data.billing_address}
                                onChange={(e) => setData('billing_address', e.target.value)}
                                required
                                rows={3}
                            />
                            <InputError message={errors.billing_address} className="mt-2" />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setIsCreateModalOpen(false)}>
                            Annuler
                        </SecondaryButton>
                        <PrimaryButton disabled={processing}>
                            {editingPartner ? 'Mettre à jour' : 'Créer le Partenaire'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
