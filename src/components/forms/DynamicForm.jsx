'use client';

import React, { useState } from 'react';
import { FormField } from './primitives/FormField';
import { TextInput } from './primitives/TextInput';
import { SelectInput } from './primitives/SelectInput';
import { TextareaInput } from './primitives/TextareaInput';
import { SwitchInput } from './primitives/SwitchInput';
import { CardSelect } from './primitives/CardSelect';
import { TagCloudSelect } from './primitives/TagCloudSelect';
import { DatePicker } from './primitives/DatePicker';
import { FileUpload } from './primitives/FileUpload';
import { Loader2, Check } from 'lucide-react';

/**
 * DynamicForm: Declarative schema-driven form renderer for fast, compact forms across the site.
 * Features conditional branching (showIf), date pickers, file uploads, and auto-validation.
 */
export const DynamicForm = ({
    fields = [], // Array of field configurations: { name, label, type, required, showIf, ... }
    initialValues = {},
    onSubmit, // async (values) => void
    submitLabel = 'Submit',
    className = '',
}) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const updateField = (name, val) => {
        setValues((prev) => ({ ...prev, [name]: val }));
        if (errors[name]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    const validate = () => {
        const newErrors = {};
        fields.forEach((f) => {
            // Conditional branching check: do not validate if hidden
            if (f.showIf && !f.showIf(values)) return;

            if (f.required && (values[f.name] === undefined || values[f.name] === null || values[f.name] === '' || (Array.isArray(values[f.name]) && values[f.name].length === 0))) {
                newErrors[f.name] = `${f.label || f.name} is required.`;
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setSubmitting(true);
        try {
            await onSubmit(values);
            setSuccess(true);
        } finally {
            setSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="p-6 rounded-sm border border-[#C59B27]/40 bg-[#C59B27]/10 text-center space-y-2 animate-celebrate-burst">
                <div className="w-10 h-10 rounded-full bg-[#C59B27] text-white flex items-center justify-center mx-auto">
                    <Check size={20} className="stroke-[3]" />
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">Submission Received</h3>
                <p className="text-xs text-[var(--text-muted)] font-sans">Thank you. Your records have been updated successfully.</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className={`space-y-4 ${className}`}>
            {fields.map((field) => {
                // Conditional branching logic: hide field if predicate returns false
                if (field.showIf && !field.showIf(values)) {
                    return null;
                }

                const val = values[field.name];
                const err = errors[field.name];

                if (field.type === 'switch') {
                    return (
                        <SwitchInput
                            key={field.name}
                            id={field.name}
                            title={field.label}
                            description={field.helperText}
                            icon={field.icon}
                            checked={!!val}
                            onChange={(checked) => updateField(field.name, checked)}
                        />
                    );
                }

                if (field.type === 'date') {
                    return (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={field.label}
                            required={field.required}
                            error={err}
                            helperText={field.helperText}
                        >
                            <DatePicker
                                id={field.name}
                                value={val}
                                onChange={(e) => updateField(field.name, e.target.value)}
                                min={field.min}
                                max={field.max}
                                error={!!err}
                            />
                        </FormField>
                    );
                }

                if (field.type === 'file') {
                    return (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={field.label}
                            required={field.required}
                            error={err}
                            helperText={field.helperText}
                        >
                            <FileUpload
                                id={field.name}
                                value={val}
                                onChange={(file) => updateField(field.name, file)}
                                accept={field.accept}
                                maxSizeBytes={field.maxSizeBytes}
                                helperText={field.helperText}
                                error={!!err}
                            />
                        </FormField>
                    );
                }

                if (field.type === 'cards') {
                    return (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={field.label}
                            required={field.required}
                            error={err}
                            helperText={field.helperText}
                        >
                            <CardSelect
                                name={field.name}
                                options={field.options}
                                value={val}
                                multiple={field.multiple}
                                onChange={(newVal) => updateField(field.name, newVal)}
                                error={!!err}
                            />
                        </FormField>
                    );
                }

                if (field.type === 'tags') {
                    return (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={field.label}
                            required={field.required}
                            error={err}
                            helperText={field.helperText}
                        >
                            <TagCloudSelect
                                options={field.options}
                                value={val || []}
                                onChange={(newVal) => updateField(field.name, newVal)}
                                max={field.max}
                                error={!!err}
                            />
                        </FormField>
                    );
                }

                if (field.type === 'select') {
                    return (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={field.label}
                            required={field.required}
                            error={err}
                            helperText={field.helperText}
                        >
                            <SelectInput
                                id={field.name}
                                options={field.options}
                                value={val}
                                onChange={(e) => updateField(field.name, e.target.value)}
                                placeholder={field.placeholder}
                                leftIcon={field.icon}
                                error={!!err}
                            />
                        </FormField>
                    );
                }

                if (field.type === 'textarea') {
                    return (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={field.label}
                            required={field.required}
                            error={err}
                            helperText={field.helperText}
                        >
                            <TextareaInput
                                id={field.name}
                                value={val}
                                onChange={(e) => updateField(field.name, e.target.value)}
                                placeholder={field.placeholder}
                                rows={field.rows || 3}
                                maxLength={field.maxLength}
                                error={!!err}
                            />
                        </FormField>
                    );
                }

                // Default: text, email, tel, url
                return (
                    <FormField
                        key={field.name}
                        id={field.name}
                        label={field.label}
                        required={field.required}
                        error={err}
                        helperText={field.helperText}
                    >
                        <TextInput
                            id={field.name}
                            type={field.type || 'text'}
                            value={val}
                            onChange={(e) => updateField(field.name, e.target.value)}
                            placeholder={field.placeholder}
                            leftIcon={field.icon}
                            error={!!err}
                        />
                    </FormField>
                );
            })}

            <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 bg-[#C59B27] hover:bg-[#DDB748] active:bg-[#B38B20] text-[#0C1017] font-mono font-bold text-xs uppercase tracking-wider rounded-sm transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
                {submitting ? (
                    <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Processing...</span>
                    </>
                ) : (
                    <span>{submitLabel}</span>
                )}
            </button>
        </form>
    );
};
