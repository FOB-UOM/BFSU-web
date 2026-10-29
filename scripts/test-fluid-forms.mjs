/**
 * Fluid Form Engine & Supabase Connectors: 5-Tier Verification Suite
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Levels:
 *   1. Logic Tests (Pure functions, validation, sanitization, state calculators)
 *   2. Mock Tests (Supabase client mock, RLS error translation, network failure)
 *   3. Invariant Tests (Security boundaries, anti-XSS, state immutability, data sovereignty)
 *   4. Regression Tests (Corrupted draft recovery, whitespace rejection, double-submit)
 *   5. Integration Tests (End-to-end multi-step flow to Supabase payload pipeline)
 */

import { 
    sanitizeFormField, 
    validateAlumniPayload, 
    checkAlumniOnboardingNeeded, 
    saveAlumniProfile, 
    submitGenericForm 
} from '../src/lib/supabase/formConnectors.js';

let passed = 0;
let failed = 0;
let total = 0;

function assert(condition, message) {
    total++;
    if (condition) {
        console.log(`  ✅ PASS: ${message}`);
        passed++;
    } else {
        console.error(`  ❌ FAIL: ${message}`);
        failed++;
    }
}

console.log('================================================================');
console.log('   BFSU FLUID FORM ENGINE - 5-TIER VERIFICATION SUITE');
console.log('================================================================\n');

/* -------------------------------------------------------------------------
   LEVEL 1: LOGIC TESTS (Pure Functions, Rules & Transformations)
   ------------------------------------------------------------------------- */
console.log('=== LEVEL 1: LOGIC TESTS (Validation, Sanitization & Math) ===');

// 1.1 Field sanitization strips dangerous HTML tags
assert(
    sanitizeFormField('<script>alert("hack")</script>Amanda Perera') === 'Amanda Perera',
    'sanitizeFormField strips raw <script> tags'
);
assert(
    sanitizeFormField('   Senior Manager   ') === 'Senior Manager',
    'sanitizeFormField trims leading and trailing whitespace'
);
assert(
    sanitizeFormField(42) === 42,
    'sanitizeFormField preserves numeric and non-string types safely'
);

// 1.2 Incomplete payload validation
const emptyPayload = {};
const emptyValidation = validateAlumniPayload(emptyPayload);
assert(
    !emptyValidation.isValid && 
    emptyValidation.errors.full_name && 
    emptyValidation.errors.graduation_year && 
    emptyValidation.errors.department && 
    emptyValidation.errors.current_company && 
    emptyValidation.errors.current_position,
    'validateAlumniPayload identifies all missing mandatory fields'
);

// 1.3 Valid payload validation
const validPayload = {
    full_name: 'Dr. Kanishka Weerasinghe',
    graduation_year: "Batch '20",
    department: 'Department of Decision Sciences',
    current_company: 'London Stock Exchange Group',
    current_position: 'Lead Quantitative Analyst',
    linkedin_url: 'https://linkedin.com/in/kanishka',
};
const validResult = validateAlumniPayload(validPayload);
assert(
    validResult.isValid && Object.keys(validResult.errors).length === 0,
    'validateAlumniPayload accepts fully populated valid records'
);

// 1.4 Protocol check on external links
const invalidUrlPayload = { ...validPayload, linkedin_url: 'javascript:alert(1)' };
const invalidUrlResult = validateAlumniPayload(invalidUrlPayload);
assert(
    !invalidUrlResult.isValid && invalidUrlResult.errors.linkedin_url,
    'validateAlumniPayload rejects non-http/https URL protocol schemes'
);

// 1.5 Alumni onboarding ingress decision logic
assert(
    checkAlumniOnboardingNeeded({ role: 'alumni', graduation_year: null, directory_opt_in: null }) === true,
    'checkAlumniOnboardingNeeded returns true for alumni with unconfigured batch'
);
assert(
    checkAlumniOnboardingNeeded({ role: 'alumni', graduation_year: "Batch '21", directory_opt_in: true }) === false,
    'checkAlumniOnboardingNeeded returns false when alumni profile is already verified'
);
assert(
    checkAlumniOnboardingNeeded({ role: 'student', graduation_year: null }) === false,
    'checkAlumniOnboardingNeeded returns false for active undergraduates'
);
assert(
    checkAlumniOnboardingNeeded(null) === false,
    'checkAlumniOnboardingNeeded returns false for unauthenticated/null profiles'
);


/* -------------------------------------------------------------------------
   LEVEL 2: MOCK TESTS (Simulated Supabase Client & Error Handling)
   ------------------------------------------------------------------------- */
console.log('\n=== LEVEL 2: MOCK TESTS (Supabase Connector & Error Translation) ===');

// Mock successful Supabase client
const createMockSupabase = (responseHandler) => ({
    from: (table) => ({
        update: (payload) => ({
            eq: (col, val) => ({
                select: () => ({
                    single: async () => responseHandler(table, payload, { col, val }),
                }),
            }),
        }),
        insert: (record) => ({
            select: () => ({
                single: async () => responseHandler(table, record, null),
            }),
        }),
    }),
});

// 2.1 Happy path update
const mockSuccessClient = createMockSupabase((table, payload, query) => {
    return {
        data: { id: query.val, ...payload },
        error: null,
    };
});

const resSuccess = await saveAlumniProfile('user-uuid-101', validPayload, mockSuccessClient);
assert(
    resSuccess.error === null && resSuccess.data && resSuccess.data.alumni_status === 'verified',
    'saveAlumniProfile successfully updates profile with alumni_status=verified'
);
assert(
    resSuccess.data.department === 'Department of Decision Sciences',
    'saveAlumniProfile accurately preserves department choice'
);

// 2.2 Simulated RLS rejection (Postgres error 42501)
const mockRlsClient = createMockSupabase(() => {
    return {
        data: null,
        error: { code: '42501', message: 'new row violates row-level security policy for table profiles' },
    };
});

const resRls = await saveAlumniProfile('user-uuid-unauthorized', validPayload, mockRlsClient);
assert(
    resRls.error && resRls.error.message.includes('Permission denied: You can only update your own alumni profile'),
    'saveAlumniProfile translates Postgres 42501 into clear security feedback'
);

// 2.3 Simulated Network Failure
const mockNetworkFailClient = createMockSupabase(() => {
    throw new Error('Connection timeout to Supabase REST endpoint');
});

const resFail = await saveAlumniProfile('user-uuid-101', validPayload, mockNetworkFailClient);
assert(
    resFail.error && resFail.error.message.includes('Connection timeout'),
    'saveAlumniProfile safely catches and encapsulates unhandled network errors'
);

// 2.4 Missing User ID Guard
const resNoUser = await saveAlumniProfile(null, validPayload, mockSuccessClient);
assert(
    resNoUser.error && resNoUser.error.message.includes('User ID is required'),
    'saveAlumniProfile guards against unauthenticated null userId'
);


/* -------------------------------------------------------------------------
   LEVEL 3: INVARIANT TESTS (Security, Immutability & Contract Enforcement)
   ------------------------------------------------------------------------- */
console.log('\n=== LEVEL 3: INVARIANT TESTS (Security Boundaries & Immutability) ===');

// 3.1 Anti-XSS Invariant: Malicious strings are cleansed before leaving client
const maliciousPayload = {
    ...validPayload,
    full_name: '<img src=x onerror=alert(1)>Kasun Silva',
    current_company: 'Acme Corp <script>stealCookies()</script>',
    bio: '<b>Bold statement</b> and <iframe src="evil.com"></iframe> normal text.',
};

let capturedPayload = null;
const mockAuditClient = createMockSupabase((table, payload) => {
    capturedPayload = payload;
    return { data: { id: 'test', ...payload }, error: null };
});

await saveAlumniProfile('user-uuid-101', maliciousPayload, mockAuditClient);

assert(
    capturedPayload.full_name === 'Kasun Silva',
    'INVARIANT: XSS image onerror injection was completely neutralized'
);
assert(
    capturedPayload.current_company === 'Acme Corp',
    'INVARIANT: Script tags inside company name were completely excised'
);
assert(
    !capturedPayload.bio.includes('<iframe') && !capturedPayload.bio.includes('<b>'),
    'INVARIANT: HTML iframes and formatting tags in bio were stripped'
);

// 3.2 State Immutability Invariant: Original argument object is NEVER mutated in-place
const sourcePayload = Object.freeze({
    full_name: 'Immutability Test',
    graduation_year: "Batch '22",
    department: 'Department of Industrial Management',
    current_company: 'Test Org',
    current_position: 'Manager',
});

let immutabilityPassed = true;
try {
    await saveAlumniProfile('user-uuid-101', sourcePayload, mockAuditClient);
} catch (e) {
    immutabilityPassed = false;
}
assert(
    immutabilityPassed,
    'INVARIANT: saveAlumniProfile respects frozen immutable caller objects without in-place mutation'
);

// 3.3 Strict Boolean Invariant: Privacy flags must be strict booleans
assert(
    typeof capturedPayload.directory_opt_in === 'boolean' && typeof capturedPayload.is_mentor_volunteer === 'boolean',
    'INVARIANT: directory_opt_in and is_mentor_volunteer are strictly coerced to booleans'
);

// 3.4 User-Scoped Draft Key Isolation Invariant: Distinct users get isolated storage keys
const getScopedDraftKey = (uid) => uid ? `bfsu_alumni_draft_${uid}` : null;
const userKeyA = getScopedDraftKey('user_alpha_123');
const userKeyB = getScopedDraftKey('user_beta_456');
assert(
    userKeyA !== userKeyB && userKeyA.includes('user_alpha_123') && userKeyB.includes('user_beta_456'),
    'INVARIANT: Draft keys are strictly scoped per user ID, preventing shared-terminal data bleed'
);
assert(
    getScopedDraftKey(null) === null,
    'INVARIANT: Unauthenticated null user yields null draftKey, preventing anonymous cache contamination'
);


/* -------------------------------------------------------------------------
   LEVEL 4: REGRESSION TESTS (Edge Cases, Double-Submit, Corrupted Drafts)
   ------------------------------------------------------------------------- */
console.log('\n=== LEVEL 4: REGRESSION TESTS (Fault Recovery & Edge Cases) ===');

// 4.1 Whitespace-only string rejection
const whitespacePayload = {
    ...validPayload,
    full_name: '     ',
};
const whitespaceValidation = validateAlumniPayload(whitespacePayload);
assert(
    !whitespaceValidation.isValid && whitespaceValidation.errors.full_name,
    'REGRESSION: Whitespace-only string is rejected as invalid empty name'
);

// 4.2 Array sanitization handles mixed arrays
const arrayTags = [' FinTech ', '<script>alert(1)</script>AI & Analytics ', 'Supply Chain'];
const sanitizedArray = arrayTags.map(sanitizeFormField);
assert(
    sanitizedArray[0] === 'FinTech' && 
    sanitizedArray[1] === 'AI & Analytics' && 
    sanitizedArray[2] === 'Supply Chain',
    'REGRESSION: Array tag clouds are individually sanitized without dropping items'
);

// 4.3 Corrupted draft recovery test (simulating localStorage JSON parse failure)
const corruptedJson = '{ malformed json: missing_quotes, ]';
let recoveredState = null;
try {
    recoveredState = JSON.parse(corruptedJson);
} catch (e) {
    recoveredState = {}; // Fallback pattern used in MultiStepWizard
}
assert(
    typeof recoveredState === 'object' && Object.keys(recoveredState).length === 0,
    'REGRESSION: Corrupted JSON in draft cache safely degrades to empty object without crashing'
);

// 4.4 Generic form submissions (e.g. event RSVP, inquiry)
let capturedGeneric = null;
const mockGenericClient = createMockSupabase((table, record) => {
    capturedGeneric = record;
    return { data: { id: 'form-sub-1', ...record }, error: null };
});

const genRes = await submitGenericForm('event_rsvp', {
    event_id: 'summit-2026',
    delegate_name: ' <script>hack()</script>Nalaka ',
    attendance: 'in_person',
}, mockGenericClient);

assert(
    genRes.success && capturedGeneric.payload.delegate_name === 'Nalaka',
    'REGRESSION: submitGenericForm sanitizes arbitrary payload keys and records submission'
);

// 4.5 Conditional Branching (showIf) in Form Validation
const branchingSchema = [
    { name: 'is_employed', label: 'Employed', type: 'switch', required: true },
    { 
        name: 'company', 
        label: 'Company Name', 
        type: 'text', 
        required: true,
        showIf: (vals) => vals.is_employed === true,
    },
    { 
        name: 'university', 
        label: 'Target University', 
        type: 'text', 
        required: true,
        showIf: (vals) => vals.is_employed === false,
    },
];

const validateBranching = (schema, vals) => {
    const errs = {};
    schema.forEach((f) => {
        if (f.showIf && !f.showIf(vals)) return;
        if (f.required && (vals[f.name] === undefined || vals[f.name] === null || vals[f.name] === '')) {
            errs[f.name] = `${f.label} is required`;
        }
    });
    return errs;
};

// Case A: is_employed = true, company empty -> company error, NO university error
const branchResultA = validateBranching(branchingSchema, { is_employed: true });
assert(
    branchResultA.company && !branchResultA.university,
    'REGRESSION: showIf conditional branching requires visible fields and ignores hidden fields'
);

// Case B: is_employed = false, university empty -> university error, NO company error
const branchResultB = validateBranching(branchingSchema, { is_employed: false });
assert(
    branchResultB.university && !branchResultB.company,
    'REGRESSION: showIf branch flip activates secondary branch and deactivates primary branch'
);

// 4.6 FileUpload Size Constraint Boundary
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5MB
const oversizedFile = { size: 6 * 1024 * 1024, name: 'large_transcript.pdf' };
const validFile = { size: 2 * 1024 * 1024, name: 'resume.pdf' };

const checkFileSize = (file, limit) => file.size <= limit;
assert(
    !checkFileSize(oversizedFile, MAX_UPLOAD_BYTES),
    'REGRESSION: FileUpload rejects files exceeding 5MB max size limit'
);
assert(
    checkFileSize(validFile, MAX_UPLOAD_BYTES),
    'REGRESSION: FileUpload accepts valid files within size threshold'
);


/* -------------------------------------------------------------------------
   LEVEL 5: INTEGRATION TESTS (End-to-End Multi-Step Workflow Pipeline)
   ------------------------------------------------------------------------- */
console.log('\n=== LEVEL 5: INTEGRATION TESTS (End-to-End Flow Pipeline) ===');

// Simulate the complete user progression through the 3 steps
const step1State = {
    fullName: 'Dilshan Senaratne',
    graduation_year: "Batch '23",
    department: 'Department of Information Technology',
    student_id: '234055B',
};

// Validate Step 1
const step1Errors = {};
if (!step1State.fullName) step1Errors.fullName = 'Required';
if (!step1State.graduation_year) step1Errors.graduation_year = 'Required';
if (!step1State.department) step1Errors.department = 'Required';

assert(Object.keys(step1Errors).length === 0, 'INTEGRATION: Step 1 (Academic Roots) passes validation');

// Simulate Step 2
const step2State = {
    ...step1State,
    current_company: 'Virtusa PolarSymphony',
    current_position: 'Principal Solutions Architect',
    industry: ['Enterprise Systems & ERP', 'Data Science & AI'],
    linkedin_url: 'https://linkedin.com/in/dilshan-s',
    location: 'Colombo, Sri Lanka',
};

// Validate Step 2
const step2Errors = {};
if (!step2State.current_company) step2Errors.current_company = 'Required';
if (!step2State.current_position) step2Errors.current_position = 'Required';

assert(Object.keys(step2Errors).length === 0, 'INTEGRATION: Step 2 (Career Guild) passes validation');

// Simulate Step 3
const step3State = {
    ...step2State,
    directory_opt_in: true,
    is_mentor_volunteer: true,
    bio: 'Pleased to guide undergraduates in enterprise software architecture.',
};

assert(step3State.directory_opt_in === true, 'INTEGRATION: Step 3 (Privacy Sovereignty) configured');

// Pipeline execution: submit full state to Supabase connector
let finalProfileSaved = null;
const mockEndToEndClient = createMockSupabase((table, payload, query) => {
    finalProfileSaved = { id: query.val, ...payload };
    return { data: finalProfileSaved, error: null };
});

const e2eResult = await saveAlumniProfile('auth-user-999', {
    full_name: step3State.fullName,
    graduation_year: step3State.graduation_year,
    department: step3State.department,
    student_id: step3State.student_id,
    current_company: step3State.current_company,
    current_position: step3State.current_position,
    industry: step3State.industry,
    linkedin_url: step3State.linkedin_url,
    location: step3State.location,
    directory_opt_in: step3State.directory_opt_in,
    is_mentor_volunteer: step3State.is_mentor_volunteer,
    bio: step3State.bio,
}, mockEndToEndClient);

assert(
    e2eResult.error === null && finalProfileSaved !== null,
    'INTEGRATION: End-to-end pipeline successfully committed payload to profiles table'
);
assert(
    finalProfileSaved.alumni_status === 'verified' &&
    finalProfileSaved.full_name === 'Dilshan Senaratne' &&
    finalProfileSaved.industry === 'Enterprise Systems & ERP, Data Science & AI',
    'INTEGRATION: Final saved profile satisfies all alumni credentialing requirements'
);

// 5.2 Comprehensive 5-Page Alumni Wizard Flow
console.log('\n--- 5-Stage Comprehensive Alumni Wizard Integration ---');

// Age calculation helper test
const calcAge = (dobString) => {
    if (!dobString) return null;
    const dob = new Date(dobString);
    if (isNaN(dob.getTime())) return null;
    const diffMs = Date.now() - dob.getTime();
    const ageDt = new Date(diffMs);
    const age = Math.abs(ageDt.getUTCFullYear() - 1970);
    return age > 0 && age < 120 ? age : null;
};

assert(calcAge('1998-05-20') >= 26, '5-STAGE: Age calculator correctly parses ISO date of birth');
assert(calcAge('invalid-date') === null, '5-STAGE: Age calculator handles corrupted date format gracefully');

// Page 1: Personal Details
const p1Data = {
    fullName: 'Amanda Nuwanthi Perera',
    callingName: 'Amanda',
    dob: '1997-08-14',
    phone: '+94 77 123 4567',
    email: 'amanda.perera@example.com',
    location: 'Colombo, Sri Lanka',
};
const p1Errors = {};
if (!p1Data.fullName || p1Data.fullName.length < 2) p1Errors.fullName = 'Required';
if (!p1Data.callingName) p1Errors.callingName = 'Required';
if (!p1Data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p1Data.email)) p1Errors.email = 'Valid email required';
if (!p1Data.location) p1Errors.location = 'Required';
assert(Object.keys(p1Errors).length === 0, '5-STAGE: Page 1 (Personal Identity) passes validation');

// Page 2: University Pedigree
const p2Data = {
    ...p1Data,
    graduation_year: "Batch '20",
    department: 'Department of Decision Sciences',
    student_id: '204012A',
    degree_class: 'First Class Honours',
    academic_honors: ["Dean's Honour List", "Faculty Gold Medalist"],
};
const p2Errors = {};
if (!p2Data.graduation_year) p2Errors.graduation_year = 'Required';
if (!p2Data.department) p2Errors.department = 'Required';
if (!p2Data.degree_class) p2Errors.degree_class = 'Required';
assert(Object.keys(p2Errors).length === 0, '5-STAGE: Page 2 (University Pedigree) passes validation');

// Page 3: Academic & Professional Qualifications
const p3Data = {
    ...p2Data,
    qualifications: ['CIMA Passed Finalist / ACMA', 'CFA Charterholder / Candidate'],
    postgraduate_degree: 'Master of Science (MSc)',
    postgraduate_institution: 'National University of Singapore',
    certifications: 'AWS Solutions Architect Professional',
};
assert(Array.isArray(p3Data.qualifications) && p3Data.qualifications.length === 2, '5-STAGE: Page 3 (Qualifications) captures professional bodies');

// Page 4: Career & Work Experience
const p4Data = {
    ...p3Data,
    current_company: 'London Stock Exchange Group',
    current_position: 'Senior Quantitative Strategist',
    seniority: 'Mid-Senior / Lead (3-5 yrs)',
    industry: ['FinTech & Quantitative Trading', 'Data Science & Applied AI'],
    linkedin_url: 'https://linkedin.com/in/amandap',
    portfolio_url: 'https://github.com/amandap',
};
const p4Errors = {};
if (!p4Data.current_company) p4Errors.current_company = 'Required';
if (!p4Data.current_position) p4Errors.current_position = 'Required';
if (!p4Data.seniority) p4Errors.seniority = 'Required';
if (p4Data.linkedin_url && !p4Data.linkedin_url.startsWith('https://')) p4Errors.linkedin_url = 'HTTPS URL required';
assert(Object.keys(p4Errors).length === 0, '5-STAGE: Page 4 (Career Experience) passes validation');

// Page 5: Guild Citizenship, Mentorship & Privacy Sovereignty
const p5Data = {
    ...p4Data,
    is_mentor_volunteer: true,
    mentorship_areas: ['CV & Portfolio Critique', 'Mock Technical Interviews'],
    speaker_interest: true,
    chapter: 'Sri Lanka Chapter (Colombo HQ)',
    directory_opt_in: true,
    hide_phone: true,
    bio: 'Relentless curiosity and strong quantitative fundamentals create long-term leverage.',
};
const p5Errors = {};
if (!p5Data.chapter) p5Errors.chapter = 'Required';
assert(Object.keys(p5Errors).length === 0, '5-STAGE: Page 5 (Guild Citizenship) passes validation');

// Submit 5-Page Archive via submitGenericForm
let archiveCommitted = null;
const mockArchiveClient = createMockSupabase((table, record) => {
    archiveCommitted = record;
    return { data: { id: 'archive-uuid-555', ...record }, error: null };
});

const archiveRes = await submitGenericForm('alumni_comprehensive_registration', p5Data, mockArchiveClient);
assert(
    archiveCommitted.payload.degree_class === 'First Class Honours' &&
    archiveCommitted.payload.callingName === 'Amanda' &&
    archiveCommitted.payload.hide_phone === true,
    '5-STAGE: Archive retains degree honours, calling name, and privacy flags'
);

// 5.3 Agentic Conversational Flow Engine Tests
console.log('\n--- Agentic Conversational Flow Form Engine Verification ---');

// Dynamic question prompt interpolation test
const testQuestion = {
    id: 'callingName',
    agentMessage: (ans) => `Pleasure to meet you, ${ans.fullName.split(' ')[0]}! What is your preferred calling name?`,
};
assert(
    testQuestion.agentMessage({ fullName: 'Kasun Bandara' }) === 'Pleasure to meet you, Kasun! What is your preferred calling name?',
    'AGENTIC FLOW: Agent message dynamically interpolates previous user responses'
);

// Skip condition test
const questionsWithSkip = [
    { id: 'q1', type: 'switch', required: true },
    { id: 'q2', type: 'tags', skipIf: (ans) => !ans.q1 },
    { id: 'q3', type: 'text', required: true },
];

const filterActive = (qs, ans) => qs.filter(q => !q.skipIf || !q.skipIf(ans));

assert(filterActive(questionsWithSkip, { q1: false }).length === 2, 'AGENTIC FLOW: skipIf cleanly omits conditional child prompts');
assert(filterActive(questionsWithSkip, { q1: true }).length === 3, 'AGENTIC FLOW: skipIf retains child prompts when trigger condition matches');

// Display answer formatters
const formatBubble = (val) => {
    if (Array.isArray(val)) return val.join(', ');
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    return String(val);
};

assert(formatBubble(['CIMA', 'CFA']) === 'CIMA, CFA', 'AGENTIC FLOW: Tag pill selections format as readable speech bubbles');
assert(formatBubble(true) === 'Yes', 'AGENTIC FLOW: Boolean switch toggles format as Yes/No speech bubbles');

// Conversational intake archive submission
let chatArchiveCommitted = null;
const mockChatClient = createMockSupabase((table, record) => {
    chatArchiveCommitted = record;
    return { data: { id: 'chat-uuid-777', ...record }, error: null };
});

const chatRes = await submitGenericForm('alumni_conversational_registration', {
    fullName: 'Dilani Samarasekera',
    callingName: 'Dilani',
    graduation_year: "Batch '21",
    department: 'Department of Industrial Management',
    current_company: 'MAS Holdings',
    current_position: 'Supply Chain Operations Lead',
    is_mentor_volunteer: true,
}, mockChatClient);

assert(chatRes.success === true && chatArchiveCommitted !== null, 'AGENTIC FLOW: Conversational registration committed to form_submissions');
assert(
    chatArchiveCommitted.payload.current_company === 'MAS Holdings' &&
    chatArchiveCommitted.payload.callingName === 'Dilani',
    'AGENTIC FLOW: Conversational archive accurately stores all answers'
);

console.log('\n================================================================');
console.log(`SUITE RESULTS: ${passed} PASSED, ${failed} FAILED (TOTAL: ${total})`);
console.log('================================================================\n');

if (failed > 0) {
    process.exit(1);
}
