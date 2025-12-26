import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { Languages } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

export default function LanguageSwitcher() {
    const { locale } = usePage<any>().props;
    const { post } = useForm({});

    const locales = [
        { code: 'fr', name: 'Français', flag: '🇫🇷' },
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'sw', name: 'Kiswahili', flag: '🇹🇿' },
    ];

    const currentLocale = locales.find(l => l.code === locale) || locales[0];

    const switchLanguage = (code: string) => {
        post(route('locale.update', { locale: code }), {
            preserveScroll: true,
        });
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors">
                    <span className="text-lg">{currentLocale.flag}</span>
                    <span className="text-sm font-bold uppercase tracking-wider hidden sm:inline">{currentLocale.code}</span>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40 rounded-2xl p-2">
                {locales.map((l) => (
                    <DropdownMenuItem
                        key={l.code}
                        onClick={() => switchLanguage(l.code)}
                        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer ${locale === l.code ? 'bg-primary/5 text-primary' : 'hover:bg-slate-50'
                            }`}
                    >
                        <span className="text-lg">{l.flag}</span>
                        <span className="font-bold text-sm">{l.name}</span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
