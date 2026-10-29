'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { saveAlumniProfile, submitGenericForm } from '../../lib/supabase/formConnectors';
import { AgenticFlowForm } from '../forms/AgenticFlowForm';
import { 
    BrainCircuit, 
    Building2, 
    Cpu, 
    Award, 
    GraduationCap, 
    BookOpen, 
    CheckCircle2, 
    Sparkles, 
    ArrowRight 
} from 'lucide-react';
import Link from 'next/link';
import { matchConvocationLedger } from '../../lib/services/alumniVerification';

/**
 * Celebration Screen upon Successful Submission
 */
const AgenticCelebrationView = ({ values, onClose }) => {
    return (
        <div className="text-center py-6 px-4 space-y-6 animate-celebrate-burst">
            <div className="relative inline-flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-[#C59B27]/15 border-2 border-[#C59B27] flex items-center justify-center text-[#C59B27] shadow-[0_0_30px_rgba(212,175,55,0.4)] animate-pulse">
                    <Award size={40} />
                </div>
                <div className="absolute -top-1 -right-1 p-1.5 rounded-full bg-[#C59B27] text-white">
                    <Sparkles size={14} />
                </div>
            </div>

            <div className="space-y-2">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#C59B27]/15 text-[#C59B27] border border-[#C59B27]/30">
                    Agentic Verification Complete
                </div>
                <h3 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                    Welcome to the Guild, {values.callingName || values.fullName || 'Colleague'}!
                </h3>
                <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto font-sans">
                    Your answers flowed seamlessly into the Faculty of Business verified alumni registry. Your records for <span className="font-semibold text-[var(--text-primary)]">{values.graduation_year}</span> are now active.
                </p>
            </div>

            {/* Profile summary card */}
            <div className="max-w-md mx-auto p-4 rounded-sm border border-[var(--border)] bg-[var(--bg-surface)] text-left space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-[var(--border)] pb-2">
                    <span className="text-[var(--text-faint)]">Degree Conferred:</span>
                    <span className="font-bold text-[var(--text-primary)]">{values.degree_class || 'BSc Hons'}</span>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-2">
                    <span className="text-[var(--text-faint)]">Current Firm & Role:</span>
                    <span className="font-bold text-[var(--text-primary)]">
                        {values.current_position} at {values.current_company}
                    </span>
                </div>
                <div className="flex justify-between border-b border-[var(--border)] pb-2">
                    <span className="text-[var(--text-faint)]">Regional Chapter:</span>
                    <span className="font-bold text-[#C59B27]">{values.chapter || 'Colombo HQ'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-[var(--text-faint)]">Mentorship Guild:</span>
                    <span className={values.is_mentor_volunteer ? 'text-emerald-500 font-bold' : 'text-[var(--text-faint)]'}>
                        {values.is_mentor_volunteer ? 'Active Volunteer Mentor' : 'Inactive'}
                    </span>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                    href="/alumni"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-sm bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] font-mono text-xs uppercase tracking-wider font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all flex items-center justify-center gap-2"
                >
                    <span>View Alumni Directory</span>
                    <ArrowRight size={14} />
                </Link>

                <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-sm border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] font-mono text-xs uppercase tracking-wider transition-all"
                >
                    Done & Return
                </button>
            </div>
        </div>
    );
};

/**
 * AgenticAlumniFlow: Conversational chat intake form for alumni credentials
 */
export const AgenticAlumniFlow = ({
    initialValues = {},
    onSubmitSuccess = null,
    onClose = null,
    className = '',
}) => {
    const { user, profile, refreshProfile } = useAuth();

    const [formValues, setFormValues] = useState({
        fullName: '',
        callingName: '',
        student_id: '',
        graduation_year: "Batch '23",
        department: 'Department of Decision Sciences',
        degree_class: 'Second Class Upper Division',
        current_company: '',
        current_position: '',
        seniority: 'Mid-Senior / Lead (3-5 yrs)',
        qualifications: ['CIMA Passed Finalist / ACMA'],
        is_mentor_volunteer: true,
        chapter: 'Sri Lanka Chapter (Colombo HQ)',
        bio: '',
        directory_opt_in: true,
        ...initialValues,
    });

    useEffect(() => {
        if (profile || user) {
            setFormValues((prev) => ({
                ...prev,
                fullName: profile?.full_name || user?.user_metadata?.full_name || prev.fullName,
                callingName: profile?.calling_name || prev.callingName || (user?.user_metadata?.full_name ? user.user_metadata.full_name.split(' ')[0] : ''),
                student_id: profile?.student_id || prev.student_id,
                graduation_year: profile?.graduation_year || prev.graduation_year,
                department: profile?.department || prev.department,
                current_company: profile?.current_company || prev.current_company,
                current_position: profile?.current_position || prev.current_position,
                directory_opt_in: profile?.directory_opt_in !== undefined ? profile.directory_opt_in : true,
                is_mentor_volunteer: profile?.is_mentor_volunteer !== undefined ? profile.is_mentor_volunteer : true,
                bio: profile?.bio || prev.bio,
            }));
        }
    }, [profile, user]);

    const questions = [
        {
            id: 'fullName',
            agentMessage: 'Hello and welcome to the Faculty of Business Alumni Guild! What is your full legal name as it should appear on your verified record?',
            placeholder: 'e.g. As recorded on university degree transcripts',
            type: 'text',
            required: true,
            validate: (val) => (!val || val.trim().length < 2 ? 'Please enter your full name (at least 2 letters).' : null),
        },
        {
            id: 'callingName',
            agentMessage: (ans) => `Pleasure to meet you, ${ans.fullName ? ans.fullName.split(' ')[0] : 'Colleague'}! What is your preferred calling name for peers in the alumni directory?`,
            placeholder: 'e.g. Preferred Calling Name',
            type: 'text',
            required: true,
            validate: (val) => (!val || !val.trim() ? 'Calling name is required.' : null),
        },
        {
            id: 'student_id',
            agentMessage: (ans) => `Do you recall your student registration index (e.g. 189045X)? Enter it below and I'll match your convocation record directly from the faculty ledger! (Optional, or type "skip")`,
            placeholder: 'e.g. 189045X or skip',
            type: 'text',
            required: false,
        },
        {
            id: 'graduation_year',
            agentMessage: (ans) => {
                const match = matchConvocationLedger(ans.student_id, ans.fullName);
                if (match.isMatched && match.record) {
                    return `✨ Verified against convocation archives! You graduated with ${match.record.batch} (${match.record.specialization}). Please confirm your batch below:`;
                }
                return `Wonderful, ${ans.callingName}! Which undergraduate intake batch did you graduate with at the Faculty of Business?`;
            },
            type: 'select',
            options: ["Batch '17", "Batch '18", "Batch '19", "Batch '20", "Batch '21", "Batch '22", "Batch '23", "Batch '24"],
            required: true,
        },
        {
            id: 'department',
            agentMessage: 'And which department completed your degree specialization?',
            type: 'cards',
            columns: 3,
            options: [
                {
                    value: 'Department of Decision Sciences',
                    label: 'Decision Sciences',
                    description: 'Quantitative Finance, Analytics & Econometrics',
                    icon: BrainCircuit,
                },
                {
                    value: 'Department of Industrial Management',
                    label: 'Industrial Management',
                    description: 'Operations Strategy & Supply Chain Engineering',
                    icon: Building2,
                },
                {
                    value: 'Department of Information Technology',
                    label: 'Information Technology',
                    description: 'Enterprise Computing & Software Architecture',
                    icon: Cpu,
                },
            ],
            required: true,
        },
        {
            id: 'degree_class',
            agentMessage: 'What honours classification was conferred on your degree upon convocation?',
            type: 'cards',
            columns: 2,
            options: [
                {
                    value: 'First Class Honours',
                    label: 'First Class Honours',
                    description: 'Summa Cum Laude / Top Decile',
                    icon: Award,
                },
                {
                    value: 'Second Class Upper Division',
                    label: 'Second Class Upper',
                    description: 'Magna Cum Laude Honours',
                    icon: GraduationCap,
                },
                {
                    value: 'Second Class Lower Division',
                    label: 'Second Class Lower',
                    description: 'Cum Laude Conferred Division',
                    icon: BookOpen,
                },
                {
                    value: 'General Pass / Degree Conferred',
                    label: 'General Pass',
                    description: 'BSc Hons Degree Conferred',
                    icon: CheckCircle2,
                },
            ],
            required: true,
        },
        {
            id: 'current_company',
            agentMessage: 'Now turning to your professional journey—what organization or firm are you currently building or leading with?',
            placeholder: 'e.g. London Stock Exchange Group, WSO2, McKinsey',
            type: 'text',
            required: true,
            validate: (val) => (!val || val.trim().length < 2 ? 'Please enter your current firm.' : null),
        },
        {
            id: 'current_position',
            agentMessage: (ans) => `Excellent! And what is your designation or job title at ${ans.current_company || 'your firm'}?`,
            placeholder: 'e.g. Senior Quantitative Analyst',
            type: 'text',
            required: true,
            validate: (val) => (!val || val.trim().length < 2 ? 'Please enter your position or role.' : null),
        },
        {
            id: 'seniority',
            agentMessage: 'Which echelon best represents your current career seniority?',
            type: 'cards',
            columns: 2,
            options: [
                { value: 'Associate (0-2 yrs)', label: 'Associate (0-2 yrs)', description: 'Early career graduate associate or executive' },
                { value: 'Lead / Specialist (3-5 yrs)', label: 'Lead / Specialist (3-5 yrs)', description: 'Senior practitioner or domain lead' },
                { value: 'Manager / Head (6-9 yrs)', label: 'Manager / Head (6-9 yrs)', description: 'Practice manager or departmental lead' },
                { value: 'Director / C-Suite (10+ yrs)', label: 'Director / C-Suite (10+ yrs)', description: 'Executive leadership, partner, or VP' },
                { value: 'Founder / Partner', label: 'Founder / Partner', description: 'Startup founder, venture investor, or owner' },
            ],
            required: true,
        },
        {
            id: 'qualifications',
            agentMessage: 'Which professional chartered bodies or certifications do you hold? (Select all that apply)',
            type: 'tags',
            max: 5,
            options: [
                'CIMA Passed Finalist / ACMA',
                'CFA Charterholder / Candidate',
                'ACCA Affiliate / Member',
                'SLIM / CIM Postgrad Diploma',
                'BCS CITP / Professional Member',
                'PMP Project Management Professional',
                'CA Sri Lanka / CMA Chartered',
                'AWS Solutions Architect',
            ],
            required: false,
        },
        {
            id: 'is_mentor_volunteer',
            agentMessage: 'Would you like to occasionally mentor 3rd/4th year Faculty of Business undergraduates or critique CVs?',
            type: 'switch',
            switchTitle: 'Undergraduate Mentorship Volunteer',
            switchDescription: 'Guide the next generation of Moratuwa business graduates',
            required: false,
        },
        {
            id: 'chapter',
            agentMessage: 'Which regional or global alumni chapter will you be affiliated with?',
            type: 'select',
            options: [
                'Sri Lanka Chapter (Colombo HQ)',
                'United Kingdom & Europe Chapter',
                'North America Chapter (US & Canada)',
                'Australia & New Zealand Chapter',
                'Singapore & East Asia Chapter',
                'Middle East Chapter (UAE, Qatar, Saudi Arabia)',
                'Global At-Large (Remote Members)',
            ],
            required: true,
        },
        {
            id: 'bio',
            agentMessage: 'Lastly, what advice or perspective would you share with current Faculty of Business undergraduates?',
            placeholder: 'e.g. Master quantitative foundations, ask tough questions, and build lasting friendships...',
            type: 'textarea',
            maxLength: 350,
            required: false,
            aiAssist: true,
        },
    ];

    const handleSubmit = async (values) => {
        // 1. Submit complete conversational archive
        await submitGenericForm('alumni_conversational_registration', values);

        // 2. Sync to Supabase profiles table if authenticated
        if (user) {
            const { error: profileError, data: updatedProfile } = await saveAlumniProfile(user.id, {
                full_name: values.fullName,
                graduation_year: values.graduation_year,
                department: values.department,
                current_company: values.current_company,
                current_position: values.current_position,
                directory_opt_in: values.directory_opt_in !== false,
                is_mentor_volunteer: Boolean(values.is_mentor_volunteer),
                bio: values.bio,
            });

            if (profileError) throw profileError;
            if (updatedProfile && refreshProfile) await refreshProfile();
        }

        if (onSubmitSuccess) onSubmitSuccess(values);
        return true;
    };

    return (
        <AgenticFlowForm
            title="Alumni Guild Conversational Intake"
            subtitle="An intelligent interactive intake that flows automatically into your verified record."
            questions={questions}
            values={formValues}
            onChange={setFormValues}
            onSubmit={handleSubmit}
            onClose={onClose}
            draftKey={user ? `bfsu_agentic_flow_${user.id}` : 'bfsu_agentic_flow_draft'}
            celebrationComponent={AgenticCelebrationView}
            className={className}
        />
    );
};
