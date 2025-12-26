import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { X, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

interface Step {
    target: string;
    title: string;
    description: string;
    position?: 'top' | 'bottom' | 'left' | 'right';
    image?: string;
}

interface OnboardingTourProps {
    steps: Step[];
    onComplete: () => void;
}

export default function OnboardingTour({ steps, onComplete }: OnboardingTourProps) {
    const [isVisible, setIsVisible] = useState(true);
    const [currentStep, setCurrentStep] = useState(0);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const highlightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isVisible && steps[currentStep]) {
            updatePosition();
        }
    }, [isVisible, currentStep]);

    const updatePosition = () => {
        const step = steps[currentStep];
        const element = document.querySelector(step.target);

        if (!element || !tooltipRef.current || !highlightRef.current) return;

        const rect = element.getBoundingClientRect();
        const padding = 8;

        // Position highlight
        gsap.to(highlightRef.current, {
            top: rect.top - padding,
            left: rect.left - padding,
            width: rect.width + padding * 2,
            height: rect.height + padding * 2,
            duration: 0.5,
            ease: 'power3.inOut',
        });

        // Position tooltip
        let top = 0;
        let left = 0;
        const position = step.position || 'bottom';

        switch (position) {
            case 'right':
                top = rect.top + rect.height / 2;
                left = rect.right + 20;
                break;
            case 'bottom':
                top = rect.bottom + 20;
                left = rect.left + rect.width / 2;
                break;
            case 'left':
                top = rect.top + rect.height / 2;
                left = rect.left - 320;
                break;
            case 'top':
                top = rect.top - 200;
                left = rect.left + rect.width / 2;
                break;
        }

        gsap.fromTo(tooltipRef.current,
            { opacity: 0, scale: 0.9, y: 10 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                top,
                left,
                duration: 0.4,
                ease: 'back.out(1.7)'
            }
        );
    };

    const next = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(s => s + 1);
        } else {
            finish();
        }
    };

    const prev = () => {
        if (currentStep > 0) {
            setCurrentStep(s => s - 1);
        }
    };

    const finish = () => {
        setIsVisible(false);
        onComplete();
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[9999] pointer-events-none">
            {/* Dark Backdrop with Hole */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

            {/* Highlight Box */}
            <div
                ref={highlightRef}
                className="absolute border-2 border-primary rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.5)] pointer-events-none transition-all duration-300"
            />

            {/* Tooltip */}
            <div
                ref={tooltipRef}
                className="absolute w-80 bg-white rounded-[2rem] p-6 shadow-2xl pointer-events-auto border border-slate-200"
            >
                <button onClick={finish} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <X size={18} />
                </button>

                <div className="mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                        Étape {currentStep + 1} de {steps.length}
                    </span>
                    <h3 className="text-lg font-black mt-3 uppercase tracking-tight">{steps[currentStep].title}</h3>
                    <p className="text-slate-500 text-sm mt-2 leading-relaxed font-medium">
                        {steps[currentStep].description}
                    </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <button
                        onClick={prev}
                        disabled={currentStep === 0}
                        className="p-2 rounded-xl hover:bg-slate-100 disabled:opacity-0 transition-all"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <button
                        onClick={next}
                        className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-black text-xs rounded-xl shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                    >
                        {currentStep === steps.length - 1 ? (
                            <>TERMINER <CheckCircle2 size={16} /></>
                        ) : (
                            <>SUIVANT <ChevronRight size={16} /></>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
