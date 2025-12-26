import React, { useState } from 'react';
import { usePage, router } from '@inertiajs/react';
import { Languages, Check } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

export default function LanguageSwitcher() {
    const { locale } = usePage().props as any;

    const languages = [
        { code: 'fr', name: 'Français', flag: '🇫🇷' },
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'sw', name: 'Kiswahili', flag: '🇹🇿' },
    ];

    const currentLang = languages.find(l => l.code === locale) || languages[0];

    const changeLanguage = (code: string) => {
        router.post(route('set-locale'), { locale: code }, {
            preserveScroll: true,
            onSuccess: () => window.location.reload(),
        });
    };

    return (
        <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent hover:bg-accent/80 transition-colors">
                    <span className="text-lg">{currentLang.flag}</span>
                    <span className="text-sm font-bold uppercase">{currentLang.code}</span>
                </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Content
                className="z-[100] min-w-[150px] bg-card border border-border rounded-2xl p-2 shadow-2xl shadow-black/20 animate-in slide-in-from-top-2 duration-200"
                sideOffset={8}
            >
                {languages.map((lang) => (
                    <DropdownMenu.Item
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-accent cursor-pointer outline-none transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-lg">{lang.flag}</span>
                            <span className="text-sm font-semibold">{lang.name}</span>
                        </div>
                        {locale === lang.code && <Check size={16} className="text-primary" />}
                    </DropdownMenu.Item>
                ))}
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    );
}
