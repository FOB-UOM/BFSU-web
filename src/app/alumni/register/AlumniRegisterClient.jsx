'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Container } from '../../../components/ui/Container';
import { Typography } from '../../../components/ui/Typography';
import { ComprehensiveAlumniWizard } from '../../../components/alumni/ComprehensiveAlumniWizard';
import { AgenticAlumniFlow } from '../../../components/alumni/AgenticAlumniFlow';
import { ArrowLeft, ShieldCheck, GraduationCap, Sparkles, Layers } from 'lucide-react';

export const AlumniRegisterClient = () => {
    const [flowMode, setFlowMode] = useState('agentic'); // 'agentic' | 'wizard'

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('bfsu_alumni_flow_mode');
            if (saved === 'wizard' || saved === 'agentic') {
                setFlowMode(saved);
            }
        }
    }, []);

    const handleSetFlowMode = (mode) => {
        setFlowMode(mode);
        if (typeof window !== 'undefined') {
            localStorage.setItem('bfsu_alumni_flow_mode', mode);
        }
    };

    return (
        <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] pt-24 pb-16">
            <Container>
                {/* Breadcrumbs & Mode Toggle */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/alumni"
                        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] hover:text-[#C59B27] transition-colors"
                    >
                        <ArrowLeft size={14} />
                        <span>Return to Alumni Network</span>
                    </Link>

                    {/* Mode Toggle Switcher */}
                    <div className="inline-flex p-0.5 rounded-sm bg-[var(--bg-surface)] border border-[var(--border)] text-xs font-mono">
                        <button
                            type="button"
                            onClick={() => handleSetFlowMode('agentic')}
                            className={`px-3 py-1.5 rounded-sm flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] ${
                                flowMode === 'agentic'
                                    ? 'bg-[#C59B27] text-[#0C1017] font-bold shadow-sm'
                                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                        >
                            <Sparkles size={13} />
                            <span>Conversational Agent Flow</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleSetFlowMode('wizard')}
                            className={`px-3 py-1.5 rounded-sm flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] ${
                                flowMode === 'wizard'
                                    ? 'bg-[#C59B27] text-[#0C1017] font-bold shadow-sm'
                                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                        >
                            <Layers size={13} />
                            <span>5-Stage Form Wizard</span>
                        </button>
                    </div>
                </div>

                {/* Page Header */}
                <div className="max-w-3xl mx-auto mb-8 text-center space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-mono font-bold tracking-wider uppercase bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)]">
                        <GraduationCap size={15} className="text-[#C59B27]" />
                        <span>Faculty of Business • University of Moratuwa</span>
                    </div>

                    <Typography variant="h1" className="text-3xl sm:text-4xl font-display font-bold">
                        Alumni Guild Application & Registry
                    </Typography>

                    <Typography variant="body1" className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto">
                        {flowMode === 'agentic' 
                            ? 'Experience our zero-effort conversational intake agent—answers flow seamlessly into your verified directory record.'
                            : 'Verify your academic pedigree, career accomplishments, and guild citizenship across our global chapters.'
                        }
                    </Typography>
                </div>

                {/* Form Container */}
                <div className="max-w-3xl mx-auto bg-[var(--bg-surface)] border border-[var(--border)] rounded-sm p-5 sm:p-8 shadow-2xl form-glass-panel">
                    {flowMode === 'agentic' ? (
                        <AgenticAlumniFlow />
                    ) : (
                        <ComprehensiveAlumniWizard standalone />
                    )}
                </div>

                {/* Trust & Sovereignty Badge */}
                <div className="max-w-3xl mx-auto mt-6 flex items-center justify-center gap-2 text-xs font-mono text-[var(--text-faint)]">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span>Cryptographically verified against the Faculty of Business graduate ledger. Data privacy sovereign.</span>
                </div>
            </Container>
        </main>
    );
};
