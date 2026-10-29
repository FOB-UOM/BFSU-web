---
title: "Fluid Form Engine & Conversational Agent Developer Guide"
status: "active"
created: 2026-10-02
updated: 2026-10-02
author: "Naveen"
scribe: "Antigravity"
tags: [forms, ui-engine, agentic-flow, components, mobile-ergonomics]
---

# Fluid Form Engine & Conversational Agent Developer Guide

The **BFSU Fluid Form Engine** is an enterprise-grade UI system engineered for high-completion, accessible, and kinetic form experiences across the Business Faculty Students' Union web portal.

It provides two distinct intake paradigms:
1. **Multi-Stage Wizard**: Structured, multi-step visual forms with breadcrumbs, progress tracking, and directional slide animations (e.g. [`ComprehensiveAlumniWizard.jsx`](file:///c:/Users/Naween/projects/BFSU-web/src/components/alumni/ComprehensiveAlumniWizard.jsx)).
2. **Conversational Agent Flow**: Streaming conversational interface where questions appear dynamically with typing indicators, 1-click tactile response pills, auto-scroll, and click-to-edit history (e.g. [`AgenticFlowForm.jsx`](file:///c:/Users/Naween/projects/BFSU-web/src/components/forms/AgenticFlowForm.jsx)).

---

## 1. Ergonomic & Accessibility Doctrine

All form components in `src/components/forms/primitives/` strictly uphold the following standards:

| Standard | Rule | Implementation in Code |
| :--- | :--- | :--- |
| **iOS Zoom Immunity** | Form inputs must have a font size $\ge 16\text{px}$ on mobile | `text-base sm:text-sm` on all `<input>`, `<select>`, `<textarea>` |
| **Touch Targets** | Interactive elements must satisfy $\ge 44 \times 44\text{px}$ touch envelopes | `min-h-[44px]` and `py-3 px-4` touch padding |
| **Contrast & Theming** | WCAG 2.2 AAA & APCA contrast compliant | Gold `#C59B27`, Midnight `#0C1017`, Slate `#1F2937` |
| **Keyboard Nav** | Full accessibility keyboard control | Visible focus rings (`focus:ring-2 focus:ring-gold-500/50`) |
| **Zero Layout Shift** | Error messages reserve layout height | Inline micro-transitions with min-height containers |

---

## 2. Atomic Form Primitives (`src/components/forms/primitives/`)

Every primitive is located in `src/components/forms/primitives/` and can be used standalone or inside schemas:

### A. `FormField`
Wrapper providing accessible label, optional/required badges, contextual helper text, and animated error messages.

```jsx
import { FormField } from '@/components/forms/primitives';

<FormField
  id="email"
  label="University Email"
  required
  hint="Must end with @uom.lk or @fob.mrt.ac.lk"
  error={errors.email}
>
  <TextInput id="email" value={email} onChange={setEmail} />
</FormField>
```

### B. `TextInput` & `TextareaInput`
Mobile-optimized inputs with leading/trailing icon slots, clear buttons, and focus glow effects.

```jsx
import { TextInput, TextareaInput } from '@/components/forms/primitives';

<TextInput
  id="fullName"
  placeholder="e.g. Chamath Palihapitiya"
  value={name}
  onChange={(val) => setName(val)}
  icon={<UserIcon className="w-4 h-4 text-gold-500" />}
/>

<TextareaInput
  id="bio"
  rows={4}
  maxLength={500}
  showCount
  value={bio}
  onChange={(val) => setBio(val)}
/>
```

### C. `SelectInput`
Custom-styled native select dropdown ensuring native wheel picker on iOS/Android and custom styled container on desktop.

```jsx
import { SelectInput } from '@/components/forms/primitives';

<SelectInput
  id="department"
  options={[
    { value: 'ds', label: 'Decision Sciences' },
    { value: 'im', label: 'Industrial Management' },
    { value: 'mot', label: 'Management of Technology' },
  ]}
  value={department}
  onChange={(val) => setDepartment(val)}
/>
```

### D. `CardSelect` (Visual Choice Cards)
Card grid for selecting from 2–6 distinct options with optional keyboard shortcuts (`[1]`, `[2]`, `[3]`).

```jsx
import { CardSelect } from '@/components/forms/primitives';

<CardSelect
  name="membershipTier"
  options={[
    {
      value: 'active',
      title: 'Active Mentor',
      description: 'Engage with undergrads via office hours & resume reviews',
      badge: 'Popular',
    },
    {
      value: 'passive',
      title: 'Guild Networker',
      description: 'Directory listing and quarterly newsletter updates',
    },
  ]}
  value={tier}
  onChange={(val) => setTier(val)}
/>
```

### E. `TagCloudSelect` (Multi-Select Chips)
Multi-selection pill cloud for skills, industries, or areas of interest.

```jsx
import { TagCloudSelect } from '@/components/forms/primitives';

<TagCloudSelect
  options={[
    'Financial Technology', 'Supply Chain', 'AI & Machine Learning',
    'Investment Banking', 'Management Consulting', 'Venture Capital'
  ]}
  selected={selectedIndustries}
  onChange={(tags) => setSelectedIndustries(tags)}
  maxSelect={5}
/>
```

### F. `DatePicker`
Input with automatic date parsing, calendar picker popup, and dynamic age / duration badge computation.

```jsx
import { DatePicker } from '@/components/forms/primitives';

<DatePicker
  id="birthDate"
  value={birthDate}
  onChange={(date) => setBirthDate(date)}
  maxDate={new Date()}
  showAgeBadge
/>
```

### G. `FileUpload`
Client-validated drag-and-drop file upload with 5MB quota enforcement, MIME-type filtering, and upload progress feedback.

```jsx
import { FileUpload } from '@/components/forms/primitives';

<FileUpload
  id="cv"
  accept=".pdf,.docx"
  maxSizeMB={5}
  onFileSelect={(file) => handleFileUpload(file)}
/>
```

---

## 3. Building a Multi-Step Wizard (`MultiStepWizard.jsx`)

The [`MultiStepWizard`](file:///c:/Users/Naween/projects/BFSU-web/src/components/forms/MultiStepWizard.jsx) manages navigation between stages with directional slide keyframes (`animate-form-slide-next` and `animate-form-slide-prev`), persistent draft saving, and safe-area responsive sticky action bars.

### Architecture

```mermaid
graph TD
    A[Step 1: Personal Identity] -->|Validates & Auto-Saves| B[Step 2: University Pedigree]
    B -->|Validates & Auto-Saves| C[Step 3: Qualifications]
    C -->|Validates & Auto-Saves| D[Step 4: Work Experience]
    D -->|Validates & Auto-Saves| E[Step 5: Guild Citizenship & AI Polish]
    E -->|Dual Sovereignty Check| F[Supabase / Bi-Directional Sync]
```

### Implementation Example

```jsx
import MultiStepWizard from '@/components/forms/MultiStepWizard';

const steps = [
  { id: 'personal', title: 'Personal Details', description: 'Name & Contact' },
  { id: 'pedigree', title: 'University Pedigree', description: 'Batch & Department' },
  { id: 'experience', title: 'Experience', description: 'Current Role & Skills' },
];

export function AlumniRegistration() {
  const [formData, setFormData] = useState({});

  return (
    <MultiStepWizard
      steps={steps}
      storageKey="bfsu_alumni_registration_draft"
      onComplete={async (finalData) => {
        const res = await submitToSupabase(finalData);
        return res;
      }}
    >
      {(currentStepIndex, { next, prev, updateData, data, isLastStep }) => (
        <div>
          {currentStepIndex === 0 && (
            <StepOne data={data} updateData={updateData} />
          )}
          {currentStepIndex === 1 && (
            <StepTwo data={data} updateData={updateData} />
          )}
          {currentStepIndex === 2 && (
            <StepThree data={data} updateData={updateData} />
          )}
        </div>
      )}
    </MultiStepWizard>
  );
}
```

---

## 4. Building an Agentic Conversational Flow (`AgenticFlowForm.jsx`)

The [`AgenticFlowForm`](file:///c:/Users/Naween/projects/BFSU-web/src/components/forms/AgenticFlowForm.jsx) transforms traditional static forms into a dynamic, zero-friction conversational journey.

### Key Capabilities
- **Typing Indicator**: 3-dot kinetic wave simulating real-time human agent reasoning.
- **Dynamic Interpolation**: Agent prompts can reference prior answers (e.g. `"Welcome back, {answers.fullName}! Which department did you graduate from?"`).
- **Single-Click Auto-Advancing Pills**: Options render as tactile pills. Clicking one automatically records the answer, creates a user speech bubble, and advances to the next question.
- **Auto-Scroll Engine**: Smoothly scrolls the conversation viewport to keep current inputs visible above the mobile keyboard.
- **Click-to-Edit History**: Users can click any past message bubble to rewind and modify their answer without losing subsequent valid state.

### Step Definition Schema

```javascript
const ALUMNI_QUESTIONS = [
  {
    id: 'fullName',
    agentMessage: "Hello! Welcome to the Business Faculty Alumni Guild. What is your full name?",
    inputType: 'text',
    placeholder: 'e.g. Kasun Perera',
    validate: (val) => (!val || val.trim().length < 3 ? 'Please enter your full name' : null),
  },
  {
    id: 'department',
    agentMessage: (answers) => `Great to meet you, ${answers.fullName.split(' ')[0]}! Which department did you graduate from?`,
    inputType: 'choice_pills',
    options: [
      { value: 'ds', label: '📊 Decision Sciences' },
      { value: 'im', label: '⚙️ Industrial Management' },
      { value: 'mot', label: '🚀 Management of Technology' },
    ],
  },
  {
    id: 'willingToMentor',
    agentMessage: "Would you be interested in mentoring current undergraduate students?",
    inputType: 'choice_pills',
    options: [
      { value: 'yes', label: '✅ Yes, count me in!' },
      { value: 'maybe', label: '🤔 Maybe later' },
      { value: 'no', label: '❌ Not right now' },
    ],
  },
  {
    id: 'advice',
    agentMessage: "What advice or words of wisdom would you share with current undergraduates?",
    inputType: 'textarea',
    placeholder: 'Share your advice...',
    aiAssist: true, // Enables "✨ Polish with AI"
  },
];
```

---

## 5. Offline Draft Persistence & State Recovery

Forms feature local persistence through `useFormDraft`:
1. Every keystroke is debounced and stored in browser `localStorage`.
2. If the user accidentally closes the browser tab or refreshes, a **"Draft Restored"** banner informs them that their progress is intact.
3. Upon successful form submission, the local draft is automatically purged.

```javascript
import { useFormDraft } from '@/hooks/useFormDraft';

const { draft, saveDraft, clearDraft, hasDraft } = useFormDraft('alumni_onboarding_draft');
```

---

## 6. Verification Checklist for New Forms

Before committing any new form component, verify against this checklist:
- [ ] Mobile font size on inputs is strictly $\ge 16\text{px}$ (`text-base sm:text-sm`).
- [ ] Minimum touch target of $44 \times 44\text{px}$ on all buttons, checkboxes, and select dropdowns.
- [ ] Labels have associated `htmlFor` and input `id` attributes.
- [ ] Form passes `@intuitui-labs/a11y-gate` (`pnpm test:a11y`).
- [ ] Form unit tests added to `src/components/forms/__tests__/` (`pnpm test:forms`).
- [ ] Chaos & storage corruption resilience verified (`pnpm test:chaos`).
