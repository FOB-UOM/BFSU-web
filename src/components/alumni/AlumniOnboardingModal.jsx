'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ComprehensiveAlumniWizard } from './ComprehensiveAlumniWizard';
import { AgenticAlumniFlow } from './AgenticAlumniFlow';
import { X, ExternalLink, Sparkles, Layers, MessageSquare } from 'lucide-react';
import Link from 'next/link';

/**
 * Master Alumni Onboarding Modal Component
 * Hosts both the Agentic Conversational Chat Flow and the 5-Stage Multi-Page Wizard
 * with instant fluid switching and mobile drawer/dialog ergonomics.
 */
export const AlumniOnboardingModal = () => {
    const { user, alumniOnboardingOpen, closeAlumniOnboarding } = useAuth();
    const [flowMode, setFlowMode] = useState('agentic'); // 'agentic' | 'wizard'

    // Lock background body scroll on mobile/desktop when modal is active
    useEffect(() => {
        if (alumniOnboardingOpen) {
            const originalOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = originalOverflow;
            };
        }
    }, [alumniOnboardingOpen]);

    if (!alumniOnboardingOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-form-fade-in"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    closeAlumniOnboarding();
                }
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="alumni-modal-title"
        >
            <div 
                className="relative w-full max-w-3xl bg-[var(--bg-surface)] border-t sm:border border-[var(--border)] rounded-t-2xl sm:rounded-sm p-4 sm:p-6 shadow-2xl max-h-[94vh] sm:max-h-[92vh] overflow-y-auto form-glass-panel"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Mobile Drag Indicator Bar */}
                <div className="sm:hidden w-12 h-1 bg-[var(--border-strong)] rounded-full mx-auto mb-3" />

                {/* Top Control Bar: Mode Switcher + Full Page + Close */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border)]">
                    <div className="flex items-center gap-2">
                        {/* Dual Mode Switcher */}
                        <div className="inline-flex p-0.5 rounded-sm bg-[var(--bg-elevated)] border border-[var(--border)] text-xs font-mono">
                            <button
                                type="button"
                                onClick={() => setFlowMode('agentic')}
                                className={`px-2.5 py-1 rounded-sm flex items-center gap-1.5 transition-all cursor-pointer min-h-[32px] ${
                                    flowMode === 'agentic'
                                        ? 'bg-[#C59B27] text-[#0C1017] font-bold shadow-sm'
                                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                                }`}
                                title="Conversational animated flow"
                            >
                                <Sparkles size={13} />
                                <span>Agentic Chat</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setFlowMode('wizard')}
                                className={`px-2.5 py-1 rounded-sm flex items-center gap-1.5 transition-all cursor-pointer min-h-[32px] ${
                                    flowMode === 'wizard'
                                        ? 'bg-[#C59B27] text-[#0C1017] font-bold shadow-sm'
                                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                                }`}
                                title="5-Stage multi-page form"
                            >
                                <Layers size={13} />
                                <span>5-Stage Wizard</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href="/alumni/register"
                            onClick={closeAlumniOnboarding}
                            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono text-[var(--text-muted)] hover:text-[#C59B27] hover:bg-[var(--bg-elevated)] transition-colors"
                            title="Open in full page view"
                        >
                            <ExternalLink size={13} />
                            <span>Full Page</span>
                        </Link>

                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={closeAlumniOnboarding}
                            className="p-1.5 rounded text-[var(--text-faint)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                            title="Close"
                            aria-label="Close dialog"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* Render Selected Mode */}
                {flowMode === 'agentic' ? (
                    <AgenticAlumniFlow 
                        onClose={closeAlumniOnboarding}
                    />
                ) : (
                    <ComprehensiveAlumniWizard 
                        onClose={closeAlumniOnboarding}
                    />
                )}
            </div>
        </div>
    );
};
