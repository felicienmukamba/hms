import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/brain/fa9e4f53-6373-4cdf-b997-4f301e7b11b4/hotel_hero_landing_1766711442099.png"
                    alt="Luxury Hotel"
                    className="w-full h-full object-cover blur-sm brightness-[0.3] scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-background/80" />
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <div className="flex flex-col items-center mb-10">
                    <Link href="/" className="group">
                        <div className="p-4 rounded-3xl bg-primary text-primary-foreground shadow-2xl shadow-primary/40 group-hover:scale-110 transition-transform">
                            <Hotel size={40} />
                        </div>
                    </Link>
                </div>

                <div className="w-full bg-background/40 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl">
                    {children}
                </div>

                <p className="text-center mt-8 text-white/40 text-sm">
                    &copy; {new Date().getFullYear()} LuxHMS. Tout droit réservé.
                </p>
            </div>
        </div>
    );
}

import { Hotel } from 'lucide-react';

