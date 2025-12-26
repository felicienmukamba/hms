import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    CalendarDays,
    Utensils,
    Settings,
    Users,
    Moon,
    Sun,
    Menu,
    X,
    LogOut,
    Hotel,
    Bed,
    Building2,
    Package,
    FolderTree,
    Search,
    Bell,
    UserCircle
} from 'lucide-react';
import LanguageSwitcher from '@/Components/LanguageSwitcher';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Layout({ children, header }: { children: React.ReactNode; header?: React.ReactNode }) {
    const { auth, locale } = usePage().props as any;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
    }, [theme]);

    const navigation = [
        {
            title: 'Principal',
            items: [
                { name: 'Tableau de bord', icon: LayoutDashboard, href: route('dashboard') },
                { name: 'Réservations', icon: CalendarDays, href: route('bookings.index') },
            ]
        },
        {
            title: 'CRM & Partenaires',
            items: [
                { name: 'Clients (Voyageurs)', icon: Users, href: route('guests.index') },
                { name: 'Partenaires B2B', icon: Building2, href: route('corporate-partners.index') },
            ]
        },
        {
            title: 'Hébergement',
            items: [
                { name: 'Chambres', icon: Hotel, href: route('rooms.index') },
                { name: 'Types de Chambres', icon: Bed, href: route('room-types.index') },
            ]
        },
        {
            title: 'Logistique',
            items: [
                { name: 'Articles de Stock', icon: Package, href: route('inventory-items.index') },
                { name: 'Catégories', icon: FolderTree, href: route('inventory-categories.index') },
            ]
        },
        {
            title: 'Services',
            items: [
                { name: 'Menu Digital', icon: Utensils, href: route('menu.index') },
            ]
        },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-outfit selection:bg-primary/20">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen transition-all duration-500 ease-in-out border-r border-border bg-card/40 backdrop-blur-2xl w-72",
                    !isSidebarOpen && "-translate-x-full"
                )}
            >
                <div className="flex flex-col h-full overflow-y-auto no-scrollbar">
                    {/* Header Sidebar */}
                    <div className="p-8 pb-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground shadow-2xl shadow-primary/40 rotate-3 hover:rotate-0 transition-transform">
                            <Hotel size={28} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">LuxHMS</h1>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Premium Suite</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-8 space-y-8">
                        {navigation.map((group) => (
                            <div key={group.title}>
                                <h3 className="px-4 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 mb-4">{group.title}</h3>
                                <div className="space-y-1">
                                    {group.items.map((item) => {
                                        const Icon = item.icon;
                                        // Simple check for active route
                                        const isActivePath = window.location.pathname === new URL(item.href).pathname ||
                                            (item.href !== route('dashboard') && window.location.pathname.startsWith(new URL(item.href).pathname));

                                        return (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                                                    isActivePath
                                                        ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                                                        : "hover:bg-accent text-muted-foreground hover:text-foreground"
                                                )}
                                            >
                                                <Icon size={20} className={cn("shrink-0 transition-all duration-500", isActivePath ? "scale-110 rotate-3" : "group-hover:scale-110")} />
                                                <span className="font-bold text-sm tracking-tight">{item.name}</span>
                                                {isActivePath && (
                                                    <div className="absolute right-0 top-0 h-full w-1 bg-white/20 blur-sm" />
                                                )}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>

                    {/* User Section Sidebar */}
                    <div className="p-6 m-4 mt-auto rounded-[2rem] bg-accent/30 border border-border/50">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center font-black text-primary">
                                {auth.user?.name?.charAt(0)}
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-black truncate">{auth.user?.name}</p>
                                <p className="text-[10px] uppercase font-bold text-primary/60 truncate tracking-widest">{auth.user?.role || 'Administrateur'}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                className="flex-1 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:scale-105 transition-all text-muted-foreground hover:text-foreground"
                                title="Changer le thème"
                            >
                                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="flex-1 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center hover:scale-105 transition-all text-rose-500"
                                title="Se déconnecter"
                            >
                                <LogOut size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className={cn(
                "transition-all duration-500 ease-in-out min-h-screen relative",
                isSidebarOpen ? "pl-72 focus-within:pl-72" : "pl-0"
            )}>
                {/* Header / Top Bar */}
                <header className="sticky top-0 z-40 px-8 py-6 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-border/50">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-3 bg-card border border-border hover:border-primary/50 text-muted-foreground hover:text-primary rounded-2xl transition-all shadow-sm"
                        >
                            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>

                        <div className="hidden md:flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-2xl w-96 group focus-within:border-primary/50 transition-all">
                            <Search size={18} className="text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Recherche rapide..."
                                className="bg-transparent border-none p-0 focus:ring-0 text-sm font-medium w-full placeholder:text-muted-foreground/30"
                            />
                            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-accent text-[10px] font-black text-muted-foreground/60 tracking-tighter">
                                <span>⌘</span>
                                <span>K</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-2">
                            <button className="p-3 bg-card border border-border hover:bg-accent rounded-2xl relative text-muted-foreground transition-all">
                                <Bell size={20} />
                                <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-background" />
                            </button>
                            <button className="p-3 bg-card border border-border hover:bg-accent rounded-2xl text-muted-foreground transition-all">
                                <Settings size={20} />
                            </button>
                        </div>
                        <div className="h-8 w-px bg-border/50 mx-2 hidden sm:block" />
                        <LanguageSwitcher />
                    </div>
                </header>

                {/* Sub Header / Page Title Area */}
                {header && (
                    <div className="px-8 py-10 bg-gradient-to-b from-card/30 to-transparent">
                        <div className="max-w-7xl mx-auto">
                            {header}
                        </div>
                    </div>
                )}

                {/* Content Area */}
                <div className={cn(
                    "px-8 pb-12",
                    !header && "pt-12"
                )}>
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </div>

                {/* Glass Footer */}
                <footer className="px-8 py-6 border-t border-border/40 text-center">
                    <p className="text-[10px] font-black tracking-[0.5em] uppercase text-muted-foreground/20 italic">
                        LuxHMS Premium Unified Interface • Version 2.0
                    </p>
                </footer>
            </main>
        </div>
    );
}

