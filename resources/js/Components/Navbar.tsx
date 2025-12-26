import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import LanguageSwitcher from './LanguageSwitcher';
import { Menu, X, Hotel } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Navbar() {
    const { auth } = usePage<PageProps>().props;
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
                isScrolled
                    ? "bg-background/80 backdrop-blur-lg border-b border-border py-3 shadow-lg"
                    : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 rounded-xl bg-primary text-primary-foreground group-hover:scale-110 transition-transform">
                        <Hotel size={24} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">LuxHMS</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Explorer</Link>
                    <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</Link>
                    <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">À Propos</Link>

                    <div className="h-4 w-px bg-border mx-2" />

                    <LanguageSwitcher />

                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:shadow-lg hover:shadow-primary/25 transition-all active:scale-95"
                        >
                            Dashboard
                        </Link>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link
                                href={route('login')}
                                className="text-sm font-semibold hover:text-primary transition-colors"
                            >
                                Connexion
                            </Link>
                            <Link
                                href={route('register')}
                                className="px-5 py-2.5 rounded-full bg-foreground text-background font-semibold text-sm hover:opacity-90 transition-all active:scale-95"
                            >
                                Commencer
                            </Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            <div className={cn(
                "md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-6 space-y-4 transition-all duration-300 origin-top",
                mobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
            )}>
                <Link href="#features" className="block text-lg font-medium">Explorer</Link>
                <Link href="#services" className="block text-lg font-medium">Services</Link>
                <LanguageSwitcher />
                <div className="pt-4 flex flex-col gap-3">
                    {auth.user ? (
                        <Link href={route('dashboard')} className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-center font-bold">Dashboard</Link>
                    ) : (
                        <>
                            <Link href={route('login')} className="w-full py-3 rounded-xl bg-secondary text-center font-bold">Connexion</Link>
                            <Link href={route('register')} className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-center font-bold">S'inscrire</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
