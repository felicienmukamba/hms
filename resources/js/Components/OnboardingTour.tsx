import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronRight, ChevronLeft, Check, Sparkles } from 'lucide-react';

interface Step {
    title: string;
    description: string;
    target?: string;
}

export default function OnboardingTour({ steps, onComplete }: { steps: Step[], onComplete: () => void }) {
    const [currentStep, setCurrentStep] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial animation
        gsap.fromTo(containerRef.current,
            { opacity: 0, scale: 0.9, y: 20 },
            { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
        );
    }, []);

    useEffect(() => {
        // Step transition animation
        gsap.fromTo(contentRef.current,
            { x: 50, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
        );
    }, [currentStep]);

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            gsap.to(containerRef.current, {
                opacity: 0,
                scale: 0.9,
                y: 20,
                duration: 0.4,
                onComplete: onComplete
            });
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
            <div
                ref={containerRef}
                className="w-full max-w-md bg-card border border-border rounded-[2rem] shadow-2xl overflow-hidden shadow-primary/10"
            >
                <div className="p-8">
                    <div className="flex justify-between items-center mb-10">
                        <div className="flex gap-1.5">
                            {steps.map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${i === currentStep ? 'w-8 bg-primary' : 'w-2 bg-muted'}`}
                                />
                            ))}
                        </div>
                        <span className="text-xs font-bold text-muted-foreground tracking-widest uppercase">
                            Étape {currentStep + 1} de {steps.length}
                        </span>
                    </div>

                    <div ref={contentRef}>
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 animate-pulse">
                            <Sparkles size={32} />
                        </div>
                        <h2 className="text-2xl font-bold mb-3 tracking-tight">{steps[currentStep].title}</h2>
                        <p className="text-muted-foreground leading-relaxed mb-10">
                            {steps[currentStep].description}
                        </p>
                    </div>

                    <div className="flex gap-4">
                        {currentStep > 0 && (
                            <button
                                onClick={() => setCurrentStep(currentStep - 1)}
                                className="flex-1 py-4 flex items-center justify-center gap-2 font-bold text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <ChevronLeft size={20} /> Retour
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            className="flex-[2] py-4 bg-primary text-primary-foreground rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20"
                        >
                            {currentStep === steps.length - 1 ? (
                                <>Terminer <Check size={20} /></>
                            ) : (
                                <>Continuer <ChevronRight size={20} /></>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
