import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Send, AlertCircle } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Typography } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { FacebookIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { Turnstile, turnstileEnabled } from '../components/Turnstile';
import { siteConfig } from '../data/siteConfig';
import { quickLinks } from '../data/linksData';
import { validate } from '../utils/contactValidation';
import { usePageMeta } from '../utils/usePageMeta';

const { subjects, limits } = siteConfig.contact;
const feedbackForm = quickLinks.find((l) => l.id === 'complaints');
const EMPTY = { name: '', email: '', subject: '', message: '', company_website: '' };

const fieldBase =
    'w-full rounded-xl border bg-bfsu-solid px-4 text-bfsu-ink placeholder:text-bfsu-muted/70 transition-[border-color,box-shadow] duration-200 focus:border-bfsu-gold-text focus:outline-none focus:ring-2 focus:ring-bfsu-gold-text/30';

const Field = ({ id, label, error, hint, children }) => (
    <div>
        <label htmlFor={id} className="mb-2 block text-sm font-semibold text-bfsu-ink">{label}</label>
        {children}
        {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-bfsu-muted">{hint}</p>}
        {error && (
            <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700 dark:text-red-400">
                <AlertCircle size={14} aria-hidden="true" /> {error}
            </p>
        )}
    </div>
);

export const ContactPage = () => {
    usePageMeta({ title: 'Contact Us', description: 'Send a message to the Business Faculty Students’ Union, University of Moratuwa.' });

    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle'); // idle | sending | success | error
    const [notice, setNotice] = useState('');
    const [token, setToken] = useState('');
    const [resetSignal, setResetSignal] = useState(0);
    const startedAt = useRef(Date.now());
    const statusRef = useRef(null);

    useEffect(() => {
        if (status === 'success' || status === 'error') statusRef.current?.focus();
    }, [status]);

    const set = (field) => (e) => {
        setValues((v) => ({ ...v, [field]: e.target.value }));
        if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        if (status === 'sending') return;

        const result = validate(values);
        if (!result.ok) {
            setErrors(result.errors);
            setStatus('idle');
            setNotice('');
            // focus the first invalid field
            const first = ['name', 'email', 'subject', 'message'].find((f) => result.errors[f]);
            document.getElementById(`contact-${first}`)?.focus();
            return;
        }
        if (turnstileEnabled && !token) {
            setStatus('error');
            setNotice('Please wait for the security check to finish, then try again.');
            return;
        }

        setStatus('sending');
        setNotice('');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...result.data,
                    company_website: values.company_website, // honeypot (must stay empty)
                    elapsedMs: Date.now() - startedAt.current,
                    turnstileToken: token,
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (res.ok && json.ok) {
                setStatus('success');
                setValues(EMPTY);
                setErrors({});
            } else {
                if (json.errors) setErrors(json.errors);
                setNotice(json.message || (json.errors ? 'Please check the highlighted fields.' : 'Something went wrong. Please try again.'));
                setStatus('error');
            }
        } catch {
            setNotice('We could not reach the server. Check your connection and try again.');
            setStatus('error');
        } finally {
            setResetSignal((n) => n + 1);
        }
    };

    const reset = () => {
        setStatus('idle');
        setNotice('');
        startedAt.current = Date.now();
    };

    const invalid = (f) => (errors[f] ? { 'aria-invalid': true, 'aria-describedby': `contact-${f}-error` } : {});

    return (
        <>
            <PageHeader
                eyebrow="Get in touch"
                title="Contact Us"
                lead="Questions, ideas, collaborations or feedback — send the union a message and we will read it."
            />

            <section className="pb-20 sm:pb-28">
                <Container>
                    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                        {/* form */}
                        <Reveal className="lg:col-span-7">
                            <div className="rounded-2xl border border-bfsu-line bg-bfsu-surface p-6 shadow-soft sm:p-9">
                                {status === 'success' ? (
                                    <div ref={statusRef} tabIndex={-1} role="status" className="py-6 text-center outline-none">
                                        <CheckCircle2 size={44} aria-hidden="true" className="mx-auto text-bfsu-gold-text" />
                                        <h2 className="mt-5 text-2xl font-semibold text-bfsu-ink">Message sent</h2>
                                        <p className="mx-auto mt-3 max-w-md text-bfsu-muted">
                                            Thank you. Your message has been delivered to the union. If it needs a reply, we will respond to the email address you provided.
                                        </p>
                                        <Button variant="secondary" className="mt-8" onClick={reset}>Send another message</Button>
                                    </div>
                                ) : (
                                    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={notice ? 'contact-notice' : undefined}>
                                        <div className="grid gap-6 sm:grid-cols-2">
                                            <Field id="contact-name" label="Your name" error={errors.name}>
                                                <input
                                                    id="contact-name" name="name" type="text" autoComplete="name"
                                                    maxLength={limits.nameMax} value={values.name} onChange={set('name')}
                                                    className={`${fieldBase} h-12 ${errors.name ? 'border-red-600' : 'border-bfsu-line'}`}
                                                    {...invalid('name')}
                                                />
                                            </Field>
                                            <Field id="contact-email" label="Email address" error={errors.email}>
                                                <input
                                                    id="contact-email" name="email" type="email" inputMode="email" autoComplete="email"
                                                    maxLength={limits.emailMax} value={values.email} onChange={set('email')}
                                                    className={`${fieldBase} h-12 ${errors.email ? 'border-red-600' : 'border-bfsu-line'}`}
                                                    {...invalid('email')}
                                                />
                                            </Field>
                                        </div>

                                        <Field id="contact-subject" label="Subject" error={errors.subject}>
                                            <div className="relative">
                                                <select
                                                    id="contact-subject" name="subject" value={values.subject} onChange={set('subject')}
                                                    className={`${fieldBase} h-12 appearance-none pr-11 ${values.subject ? '' : 'text-bfsu-muted'} ${errors.subject ? 'border-red-600' : 'border-bfsu-line'}`}
                                                    {...invalid('subject')}
                                                >
                                                    <option value="" disabled>Choose a subject</option>
                                                    {subjects.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                                                </select>
                                                <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-bfsu-muted" />
                                            </div>
                                        </Field>

                                        <Field id="contact-message" label="Message" error={errors.message}>
                                            <textarea
                                                id="contact-message" name="message" rows={6} maxLength={limits.messageMax}
                                                value={values.message} onChange={set('message')}
                                                className={`${fieldBase} resize-y py-3 leading-relaxed ${errors.message ? 'border-red-600' : 'border-bfsu-line'}`}
                                                {...invalid('message')}
                                            />
                                            <p className="mt-1.5 text-right text-xs tabular-nums text-bfsu-muted" aria-hidden="true">
                                                {values.message.length}/{limits.messageMax}
                                            </p>
                                        </Field>

                                        {/* Honeypot: invisible to people and assistive tech, irresistible to bots */}
                                        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                                            <label>
                                                Leave this field empty
                                                <input type="text" name="company_website" tabIndex={-1} autoComplete="off"
                                                    value={values.company_website} onChange={set('company_website')} />
                                            </label>
                                        </div>

                                        <Turnstile onToken={setToken} resetSignal={resetSignal} />

                                        {notice && (
                                            <p
                                                id="contact-notice" ref={statusRef} tabIndex={-1} role="alert"
                                                className="flex items-start gap-2 rounded-xl border border-red-600/40 bg-red-600/10 px-4 py-3 text-sm font-medium text-red-800 outline-none dark:text-red-300"
                                            >
                                                <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" /> {notice}
                                            </p>
                                        )}

                                        <div className="flex flex-wrap items-center gap-4">
                                            <Button type="submit" size="lg" loading={status === 'sending'}>
                                                {status === 'sending' ? 'Sending' : 'Send message'}
                                                {status !== 'sending' && <Send size={16} aria-hidden="true" />}
                                            </Button>
                                            <p className="text-xs text-bfsu-muted">
                                                Your details are used only to reply to your message.
                                            </p>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </Reveal>

                        {/* other channels */}
                        <Reveal delay={100} className="lg:col-span-5">
                            <Typography variant="h4" className="mb-5">Other ways to reach us</Typography>
                            <ul className="space-y-3">
                                {[
                                    { ...siteConfig.social.facebook, Icon: FacebookIcon, note: 'News, photos and announcements' },
                                    { ...siteConfig.social.linkedin, Icon: LinkedInIcon, note: 'Updates and achievements' },
                                ].map(({ label, url, Icon, note }) => (
                                    <li key={label}>
                                        <a
                                            href={url} target="_blank" rel="noopener noreferrer"
                                            className="group flex items-center gap-4 rounded-xl border border-bfsu-line bg-bfsu-surface p-4 transition-[border-color,transform] duration-300 hover:-translate-y-px hover:border-bfsu-line-strong"
                                        >
                                            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-bfsu-gold/20 text-bfsu-gold-text transition-colors group-hover:bg-bfsu-gold group-hover:text-bfsu-primary">
                                                <Icon size={20} />
                                            </span>
                                            <span>
                                                <span className="block font-semibold text-bfsu-ink">{label}</span>
                                                <span className="block text-sm text-bfsu-muted">{note}</span>
                                            </span>
                                            <span className="sr-only">(opens in a new tab)</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            {feedbackForm && (
                                <div className="mt-8 rounded-xl border border-bfsu-line-strong p-5">
                                    <p className="font-semibold text-bfsu-ink">Feedback, concerns or complaints?</p>
                                    <p className="mt-1.5 text-sm text-bfsu-muted">
                                        Use the Student Feedback Form so your message reaches the right place.
                                    </p>
                                    <Button href={feedbackForm.url} variant="ghost" arrow className="mt-3">Open the form</Button>
                                </div>
                            )}

                            {siteConfig.contact.publicEmail && (
                                <p className="mt-8 text-sm text-bfsu-muted">
                                    Prefer email?{' '}
                                    <a className="link-underline font-semibold text-bfsu-gold-text hover:text-bfsu-ink" href={`mailto:${siteConfig.contact.publicEmail}`}>
                                        {siteConfig.contact.publicEmail}
                                    </a>
                                </p>
                            )}
                        </Reveal>
                    </div>
                </Container>
            </section>
        </>
    );
};
