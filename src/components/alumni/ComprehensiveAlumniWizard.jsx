'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { saveAlumniProfile, submitGenericForm } from '../../lib/supabase/formConnectors';
import { MultiStepWizard } from '../forms/MultiStepWizard';
import { FormField } from '../forms/primitives/FormField';
import { TextInput } from '../forms/primitives/TextInput';
import { SelectInput } from '../forms/primitives/SelectInput';
import { TextareaInput } from '../forms/primitives/TextareaInput';
import { CardSelect } from '../forms/primitives/CardSelect';
import { TagCloudSelect } from '../forms/primitives/TagCloudSelect';
import { SwitchInput } from '../forms/primitives/SwitchInput';
import { DatePicker } from '../forms/primitives/DatePicker';
import { 
    GraduationCap, 
    Briefcase, 
    Building2, 
    Globe, 
    BrainCircuit, 
    Cpu, 
    Users, 
    ShieldCheck, 
    Sparkles, 
    ArrowRight,
    Award,
    Phone,
    Mail,
    MapPin,
    Calendar,
    BookOpen,
    CheckCircle2,
    Compass,
    Layers,
    User,
    Lock
} from 'lucide-react';
import Link from 'next/link';
import { useAiAssistant } from '../../lib/ai/useAiAssistant';
import { matchConvocationLedger, matchConvocationLedgerAsync, getBatchRepresentative, sanitizeLinkedInUrl } from '../../lib/services/alumniVerification';

/**
 * Helper to compute age from ISO date string
 */
const getAgeFromDob = (dobString) => {
    if (!dobString) return null;
    const dob = new Date(dobString);
    if (isNaN(dob.getTime())) return null;
    const diffMs = Date.now() - dob.getTime();
    const ageDt = new Date(diffMs);
    const age = Math.abs(ageDt.getUTCFullYear() - 1970);
    return age > 0 && age < 120 ? age : null;
};

/**
 * PAGE 1: Personal Details & Identity
 */
const PersonalDetailsStep = ({ values, onChange, errors }) => {
    const computedAge = getAgeFromDob(values.dob);

    return (
        <div className="space-y-5 animate-form-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="fullName"
                    label="Full Legal Name"
                    required
                    error={errors.fullName}
                    helperText="As recorded on your university transcripts or national identity."
                >
                    <TextInput
                        id="fullName"
                        value={values.fullName}
                        onChange={(e) => onChange({ ...values, fullName: e.target.value })}
                        placeholder="e.g. As recorded on university transcripts"
                        leftIcon={User}
                        error={!!errors.fullName}
                    />
                </FormField>

                <FormField
                    id="callingName"
                    label="Preferred / Calling Name"
                    required
                    error={errors.callingName}
                    helperText="How peers and the alumni directory should address you."
                >
                    <TextInput
                        id="callingName"
                        value={values.callingName}
                        onChange={(e) => onChange({ ...values, callingName: e.target.value })}
                        placeholder="e.g. Preferred Calling Name"
                        error={!!errors.callingName}
                    />
                </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="dob"
                    label={
                        <span className="flex items-center justify-between w-full">
                            <span>Date of Birth</span>
                            {computedAge && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#C59B27]/15 text-[#C59B27] border border-[#C59B27]/30">
                                    Age: {computedAge} yrs
                                </span>
                            )}
                        </span>
                    }
                    optional
                    error={errors.dob}
                    helperText="Used for age demographics and verification."
                >
                    <DatePicker
                        id="dob"
                        value={values.dob}
                        onChange={(e) => onChange({ ...values, dob: e.target.value })}
                        max={new Date().toISOString().split('T')[0]}
                        error={!!errors.dob}
                    />
                </FormField>

                <FormField
                    id="location"
                    label="Current Residential City & Country"
                    required
                    error={errors.location}
                    helperText="Where you currently live or work."
                >
                    <TextInput
                        id="location"
                        value={values.location}
                        onChange={(e) => onChange({ ...values, location: e.target.value })}
                        placeholder="e.g. Colombo, Sri Lanka or London, UK"
                        leftIcon={MapPin}
                        error={!!errors.location}
                    />
                </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="phone"
                    label="Contact Phone / WhatsApp"
                    optional
                    error={errors.phone}
                    helperText="Direct contact number with international dial code."
                >
                    <TextInput
                        id="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => onChange({ ...values, phone: e.target.value })}
                        placeholder="+94 77 123 4567"
                        leftIcon={Phone}
                        error={!!errors.phone}
                    />
                </FormField>

                <FormField
                    id="email"
                    label="Personal / Correspondence Email"
                    required
                    error={errors.email}
                    helperText="Primary email for alumni communications."
                >
                    <TextInput
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => onChange({ ...values, email: e.target.value })}
                        placeholder="your.email@domain.com"
                        leftIcon={Mail}
                        error={!!errors.email}
                    />
                </FormField>
            </div>
        </div>
    );
};

/**
 * PAGE 2: University Pedigree (Batch, Department, Index, Class of Degree)
 */
const UniversityPedigreeStep = ({ values, onChange, errors }) => {
    const batchOptions = [
        "Batch '17", "Batch '18", "Batch '19", "Batch '20", "Batch '21", "Batch '22", "Batch '23", "Batch '24", "Batch '25"
    ];

    const departmentOptions = [
        {
            value: 'Department of Decision Sciences',
            label: 'Decision Sciences',
            description: 'Quantitative Finance, Analytics, Operations Research & Econometrics',
            icon: BrainCircuit,
            shortcut: '1',
        },
        {
            value: 'Department of Industrial Management',
            label: 'Industrial Management',
            description: 'Operations Strategy, Supply Chain Engineering & ERP Systems',
            icon: Building2,
            shortcut: '2',
        },
        {
            value: 'Department of Information Technology',
            label: 'Information Technology',
            description: 'Enterprise Computing, Business Software & Data Architecture',
            icon: Cpu,
            shortcut: '3',
        },
    ];

    const degreeClassOptions = [
        {
            value: 'First Class Honours',
            label: 'First Class Honours',
            description: 'Summa Cum Laude / Top Decile Academic Performance',
            icon: Award,
            shortcut: '1',
        },
        {
            value: 'Second Class Upper Division',
            label: 'Second Class Upper',
            description: 'Magna Cum Laude / High Distinction Honours',
            icon: GraduationCap,
            shortcut: '2',
        },
        {
            value: 'Second Class Lower Division',
            label: 'Second Class Lower',
            description: 'Cum Laude / Conferred Honours Division',
            icon: BookOpen,
            shortcut: '3',
        },
        {
            value: 'General Pass / Degree Conferred',
            label: 'General Pass',
            description: 'BSc Hons Degree Conferred by University Senate',
            icon: CheckCircle2,
            shortcut: '4',
        },
    ];

    const academicHonorsList = [
        "Dean's Honour List",
        "Faculty Gold Medalist",
        "BFSU Executive Committee",
        "Sports Coloursman / Captain",
        "Rotaract / Toastmasters Board",
        "Batch Representative",
        "Undergraduate Research Publication",
        "National Hackathon Winner",
    ];

    const [asyncMatch, setAsyncMatch] = useState(null);

    useEffect(() => {
        let isMounted = true;
        const checkAsync = async () => {
            if (values.student_id?.trim().length >= 4 && !matchConvocationLedger(values.student_id, values.fullName).isMatched) {
                const res = await matchConvocationLedgerAsync(values.student_id, values.fullName);
                if (isMounted && res?.isMatched) {
                    setAsyncMatch(res);
                }
            } else if (isMounted) {
                setAsyncMatch(null);
            }
        };
        const timer = setTimeout(checkAsync, 250);
        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [values.student_id, values.fullName]);

    const syncMatch = matchConvocationLedger(values.student_id, values.fullName);
    const ledgerResult = syncMatch.isMatched ? syncMatch : (asyncMatch || syncMatch);
    const assignedRep = getBatchRepresentative(values.graduation_year);

    const handleApplyLedger = () => {
        if (ledgerResult.isMatched && ledgerResult.record) {
            const rec = ledgerResult.record;
            onChange({
                ...values,
                fullName: rec.full_name || values.fullName,
                callingName: rec.calling_name || values.callingName,
                graduation_year: rec.batch || values.graduation_year,
                department: rec.department || values.department,
                degree_class: rec.degree_class || values.degree_class,
                verification_source: 'convocation_ledger'
            });
        }
    };

    return (
        <div className="space-y-5 animate-form-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="graduation_year"
                    label="Undergraduate Intake Batch"
                    required
                    error={errors.graduation_year}
                    helperText="Your student intake batch at the Faculty of Business."
                >
                    <SelectInput
                        id="graduation_year"
                        options={batchOptions}
                        value={values.graduation_year}
                        onChange={(e) => onChange({ ...values, graduation_year: e.target.value })}
                        placeholder="Select intake batch..."
                        leftIcon={GraduationCap}
                        error={!!errors.graduation_year}
                    />
                </FormField>

                <FormField
                    id="student_id"
                    label="Student Registration Index"
                    optional
                    error={errors.student_id}
                    helperText="Official student index (e.g. 189045X) for ledger cross-matching."
                >
                    <TextInput
                        id="student_id"
                        value={values.student_id}
                        onChange={(e) => onChange({ ...values, student_id: e.target.value })}
                        placeholder="e.g. 189045X"
                        error={!!errors.student_id}
                    />
                </FormField>
            </div>

            {/* Instant Convocation Ledger Match Feedback */}
            {ledgerResult.isMatched && ledgerResult.record && (
                <div className="p-3.5 rounded-sm bg-[#C59B27]/10 border border-[#C59B27]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-form-fade-in shadow-sm">
                    <div className="space-y-1">
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#C59B27]">
                            <Sparkles size={13} />
                            <span>CONVOCATION LEDGER RECORD IDENTIFIED</span>
                        </div>
                        <p className="text-xs text-[var(--text-primary)] font-sans">
                            <strong className="font-semibold">{ledgerResult.record.full_name}</strong> • {ledgerResult.record.batch} • {ledgerResult.record.specialization} ({ledgerResult.record.degree_class})
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleApplyLedger}
                        className="px-3 py-1.5 bg-[#C59B27] hover:bg-[#DDB748] text-[#0C1017] font-mono text-xs font-bold rounded-sm whitespace-nowrap transition-all shadow-sm cursor-pointer"
                    >
                        Apply & Auto-Fill
                    </button>
                </div>
            )}

            {/* Reassuring Community Batch Rep Routing when Index is Unlisted */}
            {!ledgerResult.isMatched && values.student_id?.trim().length >= 4 && (
                <div className="p-3 rounded-sm bg-[var(--bg-elevated)] border border-[var(--border)] text-xs text-[var(--text-muted)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span>
                        Index not yet in instant-lookup ledger? Your application will be routed to <strong className="text-[var(--text-primary)]">{assignedRep ? `${assignedRep.name} (${assignedRep.role})` : 'your designated Batch Representative'}</strong> for prompt 1-click community verification.
                    </span>
                </div>
            )}

            <FormField
                id="department"
                label="Academic Department / Specialization"
                required
                error={errors.department}
                helperText="Select the department where you completed your honours degree."
            >
                <CardSelect
                    name="department"
                    options={departmentOptions}
                    value={values.department}
                    onChange={(val) => onChange({ ...values, department: val })}
                    columns={3}
                    error={!!errors.department}
                />
            </FormField>

            <FormField
                id="degree_class"
                label="Class of Degree Conferred"
                required
                error={errors.degree_class}
                helperText="Degree honours awarded upon convocation."
            >
                <CardSelect
                    name="degree_class"
                    options={degreeClassOptions}
                    value={values.degree_class}
                    onChange={(val) => onChange({ ...values, degree_class: val })}
                    columns={2}
                    error={!!errors.degree_class}
                />
            </FormField>

            <FormField
                id="academic_honors"
                label="Academic Accolades & University Leadership"
                optional
                helperText="Select any awards, leadership roles, or distinctions during your undergraduate years."
            >
                <TagCloudSelect
                    options={academicHonorsList}
                    value={Array.isArray(values.academic_honors) ? values.academic_honors : []}
                    onChange={(tags) => onChange({ ...values, academic_honors: tags })}
                    max={5}
                />
            </FormField>
        </div>
    );
};

/**
 * PAGE 3: Academic & Professional Qualifications
 */
const AcademicQualificationsStep = ({ values, onChange, errors }) => {
    const professionalBodies = [
        'CIMA Passed Finalist / ACMA',
        'CFA Charterholder / Candidate',
        'ACCA Affiliate / Member',
        'SLIM / CIM Postgrad Diploma',
        'BCS CITP / Professional Member',
        'PMP Project Management Professional',
        'CA Sri Lanka / CMA Chartered',
        'CIPM Chartered HR Practitioner',
        'Lean Six Sigma Black Belt',
        'AWS Certified Solutions Architect',
    ];

    const postgradOptions = [
        'None / Industry Practitioner',
        'Master of Business Administration (MBA)',
        'Master of Science (MSc)',
        'Master of Philosophy (MPhil)',
        'Doctor of Philosophy (PhD)',
        'Postgraduate Diploma (PgDip)',
    ];

    return (
        <div className="space-y-5 animate-form-fade-in">
            <FormField
                id="qualifications"
                label="Chartered & Professional Memberships"
                optional
                helperText="Select recognized professional charters, institutes, and accreditations you hold."
            >
                <TagCloudSelect
                    options={professionalBodies}
                    value={Array.isArray(values.qualifications) ? values.qualifications : []}
                    onChange={(tags) => onChange({ ...values, qualifications: tags })}
                    max={6}
                />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="postgraduate_degree"
                    label="Highest Postgraduate Degree"
                    optional
                    error={errors.postgraduate_degree}
                    helperText="Higher degree attained or currently pursuing."
                >
                    <SelectInput
                        id="postgraduate_degree"
                        options={postgradOptions}
                        value={values.postgraduate_degree}
                        onChange={(e) => onChange({ ...values, postgraduate_degree: e.target.value })}
                        placeholder="Select postgraduate degree..."
                        leftIcon={BookOpen}
                    />
                </FormField>

                <FormField
                    id="postgraduate_institution"
                    label="Postgraduate University / Institute"
                    optional
                    helperText="e.g. University of Moratuwa, NUS, LSE, Melbourne."
                >
                    <TextInput
                        id="postgraduate_institution"
                        value={values.postgraduate_institution}
                        onChange={(e) => onChange({ ...values, postgraduate_institution: e.target.value })}
                        placeholder="e.g. National University of Singapore"
                        leftIcon={Building2}
                    />
                </FormField>
            </div>

            <FormField
                id="certifications"
                label="Specialized Certifications & Licensures"
                optional
                helperText="Additional certifications (e.g. Google Cloud, Scrum PSM, DataCamp, CFA Institute)."
            >
                <TextInput
                    id="certifications"
                    value={values.certifications}
                    onChange={(e) => onChange({ ...values, certifications: e.target.value })}
                    placeholder="e.g. AWS Solutions Architect Professional, PSM II Scrum Master"
                    leftIcon={Layers}
                />
            </FormField>
        </div>
    );
};

/**
 * PAGE 4: Career & Work Experience
 */
const WorkExperienceStep = ({ values, onChange, errors }) => {
    const seniorityOptions = [
        {
            value: 'Entry / Associate (0-2 yrs)',
            label: 'Associate (0-2 yrs)',
            description: 'Early career graduate associate or executive',
            shortcut: '1',
        },
        {
            value: 'Mid-Senior / Lead (3-5 yrs)',
            label: 'Lead / Specialist (3-5 yrs)',
            description: 'Senior practitioner, domain specialist or team lead',
            shortcut: '2',
        },
        {
            value: 'Manager / Head (6-9 yrs)',
            label: 'Manager / Head (6-9 yrs)',
            description: 'Departmental manager, practice head, or architect',
            shortcut: '3',
        },
        {
            value: 'Director / C-Suite (10+ yrs)',
            label: 'Director / C-Suite (10+ yrs)',
            description: 'Executive leadership, partner, VP, or C-suite',
            shortcut: '4',
        },
        {
            value: 'Founder / Entrepreneur',
            label: 'Founder / Partner',
            description: 'Startup founder, venture investor, or business owner',
            shortcut: '5',
        },
    ];

    const industryOptions = [
        'FinTech & Quantitative Trading',
        'Data Science & Applied AI',
        'Management Consulting',
        'Supply Chain & Operations',
        'Venture Capital & PE',
        'Enterprise Software (SaaS)',
        'Banking & Capital Markets',
        'Apparel & Global Manufacturing',
        'Telecommunications & IoT',
        'Renewable Energy & ESG',
    ];

    return (
        <div className="space-y-5 animate-form-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="current_company"
                    label="Current Organization / Firm"
                    required
                    error={errors.current_company}
                    helperText="Where you currently build, lead, or consult."
                >
                    <TextInput
                        id="current_company"
                        value={values.current_company}
                        onChange={(e) => onChange({ ...values, current_company: e.target.value })}
                        placeholder="e.g. London Stock Exchange Group"
                        leftIcon={Building2}
                        error={!!errors.current_company}
                    />
                </FormField>

                <FormField
                    id="current_position"
                    label="Designation / Role"
                    required
                    error={errors.current_position}
                    helperText="Your official job title."
                >
                    <TextInput
                        id="current_position"
                        value={values.current_position}
                        onChange={(e) => onChange({ ...values, current_position: e.target.value })}
                        placeholder="e.g. Senior Quantitative Analyst"
                        leftIcon={Briefcase}
                        error={!!errors.current_position}
                    />
                </FormField>
            </div>

            <FormField
                id="seniority"
                label="Seniority Echelon"
                required
                error={errors.seniority}
                helperText="Select the bracket that best represents your career stage."
            >
                <CardSelect
                    name="seniority"
                    options={seniorityOptions}
                    value={values.seniority}
                    onChange={(val) => onChange({ ...values, seniority: val })}
                    columns={2}
                    error={!!errors.seniority}
                />
            </FormField>

            <FormField
                id="industry"
                label="Industry Sectors & Competencies"
                helperText="Select the primary industry domains where you actively operate."
            >
                <TagCloudSelect
                    options={industryOptions}
                    value={Array.isArray(values.industry) ? values.industry : []}
                    onChange={(tags) => onChange({ ...values, industry: tags })}
                    max={5}
                />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                    id="linkedin_url"
                    label="LinkedIn Profile URL"
                    optional
                    error={errors.linkedin_url}
                    helperText="Enables peer networking and verification."
                >
                    <TextInput
                        id="linkedin_url"
                        type="url"
                        value={values.linkedin_url}
                        onChange={(e) => onChange({ ...values, linkedin_url: e.target.value })}
                        onBlur={() => {
                            if (values.linkedin_url) {
                                onChange({ ...values, linkedin_url: sanitizeLinkedInUrl(values.linkedin_url) });
                            }
                        }}
                        placeholder="https://linkedin.com/in/username"
                        leftIcon={Globe}
                        error={!!errors.linkedin_url}
                    />
                </FormField>

                <FormField
                    id="portfolio_url"
                    label="Portfolio / GitHub / Personal Site"
                    optional
                    helperText="Optional link to publications, projects, or personal website."
                >
                    <TextInput
                        id="portfolio_url"
                        type="url"
                        value={values.portfolio_url}
                        onChange={(e) => onChange({ ...values, portfolio_url: e.target.value })}
                        placeholder="https://github.com/username"
                        leftIcon={Compass}
                    />
                </FormField>
            </div>
        </div>
    );
};

/**
 * PAGE 5: Guild Citizenship, Mentorship & Privacy Sovereignty (The "What else?")
 */
const GuildCitizenshipStep = ({ values, onChange }) => {
    const { polishBio, isLoading: isPolishing } = useAiAssistant();

    const handlePolishBio = async () => {
        if (!values.bio?.trim()) return;
        const result = await polishBio(values.bio, {
            fullName: values.fullName,
            current_position: values.current_position,
            current_company: values.current_company,
        });
        if (result) {
            onChange({ ...values, bio: result });
        }
    };

    const chapterOptions = [
        'Sri Lanka Chapter (Colombo HQ)',
        'United Kingdom & Europe Chapter',
        'North America Chapter (US & Canada)',
        'Australia & New Zealand Chapter',
        'Singapore & East Asia Chapter',
        'Middle East Chapter (UAE, Qatar, Saudi Arabia)',
        'Global At-Large (Remote Members)',
    ];

    const mentorshipAreaOptions = [
        'CV & Portfolio Critique',
        'Mock Technical Interviews',
        'Postgraduate Application Guidance',
        'Career Switch & Industry Insights',
        'Startup & Venture Advising',
        'Final Year Research Projects',
    ];

    return (
        <div className="space-y-5 animate-form-fade-in">
            {/* Section 1: Mentorship & Faculty Engagement */}
            <div className="p-4 rounded-sm border border-[var(--border)] bg-[var(--bg-surface)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#C59B27]">
                    <ShieldCheck size={16} />
                    <span>Mentorship & Giving Back</span>
                </div>

                <SwitchInput
                    id="is_mentor_volunteer"
                    title="Undergraduate Mentorship Volunteer"
                    description="Indicate willingness to occasionally mentor 3rd/4th year Faculty of Business undergraduates or critique CVs."
                    icon={Users}
                    checked={!!values.is_mentor_volunteer}
                    onChange={(checked) => onChange({ ...values, is_mentor_volunteer: checked })}
                />

                {values.is_mentor_volunteer && (
                    <div className="pt-2 border-t border-[var(--border)] space-y-2">
                        <label className="text-xs font-mono text-[var(--text-secondary)]">
                            Mentorship Focus Areas:
                        </label>
                        <TagCloudSelect
                            options={mentorshipAreaOptions}
                            value={Array.isArray(values.mentorship_areas) ? values.mentorship_areas : []}
                            onChange={(tags) => onChange({ ...values, mentorship_areas: tags })}
                            max={4}
                        />
                    </div>
                )}

                <SwitchInput
                    id="speaker_interest"
                    title="Faculty Guest Speaker & Panelist"
                    description="Open to invitations for BFSU research symposiums, industry webinars, or hackathon judging panels."
                    icon={Award}
                    checked={!!values.speaker_interest}
                    onChange={(checked) => onChange({ ...values, speaker_interest: checked })}
                />
            </div>

            {/* Section 2: Regional Chapter & Network Affinity */}
            <FormField
                id="chapter"
                label="Affiliated Regional / Global Alumni Chapter"
                required
                helperText="Connect with fellow Faculty of Business alumni in your geographical region."
            >
                <SelectInput
                    id="chapter"
                    options={chapterOptions}
                    value={values.chapter}
                    onChange={(e) => onChange({ ...values, chapter: e.target.value })}
                    placeholder="Select regional chapter..."
                    leftIcon={Compass}
                />
            </FormField>

            {/* Section 3: Privacy Sovereignty & Visibility Toggles */}
            <div className="p-4 rounded-sm border border-[var(--border)] bg-[var(--bg-surface)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#C59B27]">
                    <Lock size={16} />
                    <span>Privacy Sovereignty & Directory Controls</span>
                </div>

                <SwitchInput
                    id="directory_opt_in"
                    title="Public Alumni Directory Listing"
                    description="Publish your verified profile on the public BFSU Alumni Directory for peers and recruiters."
                    icon={Globe}
                    checked={values.directory_opt_in !== false}
                    onChange={(checked) => onChange({ ...values, directory_opt_in: checked })}
                />

                <SwitchInput
                    id="hide_phone"
                    title="Keep Phone / WhatsApp Private"
                    description="Keep your phone number masked from the public directory. Only verified faculty administrators may reach you."
                    icon={ShieldCheck}
                    checked={values.hide_phone !== false}
                    onChange={(checked) => onChange({ ...values, hide_phone: checked })}
                />
            </div>

            {/* Section 4: Words of Wisdom for Undergraduates */}
            <FormField
                id="bio"
                label={
                    <span className="flex items-center justify-between w-full">
                        <span>Words of Wisdom or Perspective for Current Undergraduates</span>
                        {values.bio?.trim() && (
                            <button
                                type="button"
                                onClick={handlePolishBio}
                                disabled={isPolishing}
                                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono text-[#C59B27] bg-[#C59B27]/10 hover:bg-[#C59B27]/20 border border-[#C59B27]/30 transition-all cursor-pointer"
                                title="Polish with AI assistant"
                            >
                                <Sparkles size={11} className={isPolishing ? 'animate-spin' : ''} />
                                <span>{isPolishing ? 'Polishing...' : '✨ Polish with AI'}</span>
                            </button>
                        )}
                    </span>
                }
                optional
                helperText="A brief reflection, advice on career transition, or greeting to the student community."
            >
                <TextareaInput
                    id="bio"
                    value={values.bio}
                    onChange={(e) => onChange({ ...values, bio: e.target.value })}
                    placeholder="e.g. Master the core quantitative fundamentals and stay relentlessly curious. The world rewards those who combine analytical rigor with proactive communication..."
                    rows={4}
                    maxLength={400}
                />
            </FormField>
        </div>
    );
};

/**
 * Celebration Screen upon Successful Submission
 */
const AlumniCelebrationView = ({ values, onClose }) => {
    return (
        <div className="text-center py-6 px-4 space-y-6 animate-form-fade-in">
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
                    Alumni Guild Credential Verified
                </div>
                <h3 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                    Welcome to the Guild, {values.callingName || values.fullName || 'Colleague'}
                </h3>
                <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto font-sans">
                    Your records for <span className="font-semibold text-[var(--text-primary)]">{values.graduation_year}</span> ({values.department}) have been synchronized with the live Faculty of Business network.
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
 * Master Comprehensive 5-Page Alumni Registration Wizard
 */
export const ComprehensiveAlumniWizard = ({
    initialValues = {},
    onSubmitSuccess = null,
    onClose = null,
    standalone = false,
}) => {
    const { user, profile, refreshProfile } = useAuth();

    const [formValues, setFormValues] = useState({
        // Page 1: Personal Details
        fullName: '',
        callingName: '',
        dob: '',
        phone: '',
        email: '',
        location: '',

        // Page 2: University Pedigree
        graduation_year: "Batch '23",
        department: 'Department of Decision Sciences',
        student_id: '',
        degree_class: 'Second Class Upper Division',
        academic_honors: ["Dean's Honour List"],

        // Page 3: Academic & Professional Qualifications
        qualifications: ['CIMA Passed Finalist / ACMA'],
        postgraduate_degree: 'None / Industry Practitioner',
        postgraduate_institution: '',
        certifications: '',

        // Page 4: Career & Work Experience
        current_company: '',
        current_position: '',
        seniority: 'Mid-Senior / Lead (3-5 yrs)',
        industry: ['FinTech & Quantitative Trading', 'Data Science & Applied AI'],
        linkedin_url: '',
        portfolio_url: '',

        // Page 5: Guild Citizenship & Privacy Sovereignty
        is_mentor_volunteer: true,
        mentorship_areas: ['CV & Portfolio Critique', 'Mock Technical Interviews'],
        speaker_interest: true,
        chapter: 'Sri Lanka Chapter (Colombo HQ)',
        directory_opt_in: true,
        hide_phone: true,
        bio: '',

        ...initialValues,
    });

    // Populate initial values from current profile or auth session
    useEffect(() => {
        if (profile || user) {
            setFormValues((prev) => ({
                ...prev,
                fullName: profile?.full_name || user?.user_metadata?.full_name || prev.fullName,
                callingName: profile?.calling_name || prev.callingName || (user?.user_metadata?.full_name ? user.user_metadata.full_name.split(' ')[0] : ''),
                email: user?.email || profile?.email || prev.email,
                phone: profile?.phone || prev.phone,
                graduation_year: profile?.graduation_year || prev.graduation_year,
                department: profile?.department || prev.department,
                student_id: profile?.student_id || prev.student_id,
                current_company: profile?.current_company || prev.current_company,
                current_position: profile?.current_position || prev.current_position,
                location: profile?.location || prev.location,
                linkedin_url: profile?.linkedin_url || prev.linkedin_url,
                directory_opt_in: profile?.directory_opt_in !== undefined ? profile.directory_opt_in : true,
                is_mentor_volunteer: profile?.is_mentor_volunteer !== undefined ? profile.is_mentor_volunteer : true,
                bio: profile?.bio || prev.bio,
            }));
        }
    }, [profile, user]);

    const steps = [
        {
            id: 'personal',
            title: 'Personal Identity',
            description: 'Name, preferred address, age & contacts',
            component: PersonalDetailsStep,
            validate: (values) => {
                const errors = {};
                if (!values.fullName?.trim() || values.fullName.trim().length < 2) {
                    errors.fullName = 'Full legal name is required (min 2 characters).';
                }
                if (!values.callingName?.trim()) {
                    errors.callingName = 'Preferred calling name is required.';
                }
                if (!values.location?.trim()) {
                    errors.location = 'Current residential city and country is required.';
                }
                if (!values.email?.trim()) {
                    errors.email = 'Personal contact email is required.';
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
                    errors.email = 'Please enter a valid email address.';
                }
                return errors;
            },
        },
        {
            id: 'university',
            title: 'University Pedigree',
            description: 'Batch, department & degree honours class',
            component: UniversityPedigreeStep,
            validate: (values) => {
                const errors = {};
                if (!values.graduation_year) {
                    errors.graduation_year = 'Intake batch is required.';
                }
                if (!values.department) {
                    errors.department = 'Academic department is required.';
                }
                if (!values.degree_class) {
                    errors.degree_class = 'Class of degree is required.';
                }
                return errors;
            },
        },
        {
            id: 'qualifications',
            title: 'Qualifications',
            description: 'Chartered bodies, postgrad & certifications',
            component: AcademicQualificationsStep,
            validate: () => ({}),
        },
        {
            id: 'experience',
            title: 'Work Experience',
            description: 'Company, designation, seniority & industry',
            component: WorkExperienceStep,
            validate: (values) => {
                const errors = {};
                if (!values.current_company?.trim()) {
                    errors.current_company = 'Current organization or firm is required.';
                }
                if (!values.current_position?.trim()) {
                    errors.current_position = 'Designation/role is required.';
                }
                if (!values.seniority) {
                    errors.seniority = 'Seniority bracket is required.';
                }
                if (values.linkedin_url?.trim()) {
                    const url = values.linkedin_url.trim();
                    if (!url.startsWith('https://') && !url.startsWith('http://')) {
                        errors.linkedin_url = 'LinkedIn URL must start with https://';
                    }
                }
                return errors;
            },
        },
        {
            id: 'citizenship',
            title: 'Guild Citizenship',
            description: 'Mentorship, chapter & privacy sovereignty',
            component: GuildCitizenshipStep,
            validate: (values) => {
                const errors = {};
                if (!values.chapter) {
                    errors.chapter = 'Regional chapter selection is required.';
                }
                return errors;
            },
        },
    ];

    const handleSubmit = async (values) => {
        // 1. Submit complete rich registration archive
        const archiveResult = await submitGenericForm('alumni_comprehensive_registration', values);
        if (archiveResult.error) {
            console.warn('Archive submission notice:', archiveResult.error);
        }

        // 2. If authenticated, synchronize with Supabase profiles table
        if (user) {
            const { error: profileError, data: updatedProfile } = await saveAlumniProfile(user.id, {
                full_name: values.fullName,
                graduation_year: values.graduation_year,
                department: values.department,
                student_id: values.student_id,
                current_company: values.current_company,
                current_position: values.current_position,
                industry: values.industry,
                linkedin_url: values.linkedin_url,
                location: values.location,
                directory_opt_in: values.directory_opt_in,
                is_mentor_volunteer: values.is_mentor_volunteer,
                bio: values.bio,
            });

            if (profileError) {
                throw profileError;
            }

            if (updatedProfile && refreshProfile) {
                await refreshProfile();
            }
        }

        if (onSubmitSuccess) {
            onSubmitSuccess(values);
        }

        return true;
    };

    return (
        <MultiStepWizard
            title="Alumni Guild Credentialing"
            subtitle="Verify your academic pedigree, career standing, and guild citizenship."
            steps={steps}
            values={formValues}
            onChange={setFormValues}
            onSubmit={handleSubmit}
            onClose={onClose}
            draftKey={user ? `bfsu_alumni_comprehensive_${user.id}` : 'bfsu_alumni_comprehensive_draft'}
            estimatedMinutes={4}
            submitLabel="Complete Guild Verification"
            celebrationComponent={AlumniCelebrationView}
            className={standalone ? 'max-w-3xl mx-auto' : ''}
        />
    );
};
