'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, CheckCircle2, X, AlertCircle } from 'lucide-react';

/**
 * FileUpload: Accessible drag-and-drop file upload zone with file size validation,
 * format restrictions, preview badges, and clear button.
 */
export const FileUpload = ({
    id,
    accept = 'image/*,.pdf',
    maxSizeBytes = 5 * 1024 * 1024, // 5MB default
    value = null, // File object or URL
    onChange, // (file: File | null) => void
    error = false,
    disabled = false,
    helperText = 'PDF, PNG, JPG up to 5MB',
    className = '',
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [localError, setLocalError] = useState(null);
    const inputRef = useRef(null);

    const handleFile = (file) => {
        setLocalError(null);
        if (!file) return;

        if (file.size > maxSizeBytes) {
            const maxMB = (maxSizeBytes / (1024 * 1024)).toFixed(1);
            setLocalError(`File size exceeds maximum allowed ${maxMB} MB.`);
            return;
        }

        if (onChange) {
            onChange(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!disabled) setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (disabled) return;
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile) handleFile(droppedFile);
    };

    const formatFileSize = (bytes) => {
        if (!bytes) return '';
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const currentFileName = value instanceof File ? value.name : (typeof value === 'string' ? value.split('/').pop() : null);
    const currentFileSize = value instanceof File ? formatFileSize(value.size) : null;

    return (
        <div className={`w-full space-y-2 ${className}`}>
            <input
                ref={inputRef}
                id={id}
                type="file"
                accept={accept}
                disabled={disabled}
                onChange={(e) => {
                    const selected = e.target.files?.[0];
                    if (selected) handleFile(selected);
                }}
                className="hidden"
            />

            {!value ? (
                <div
                    onClick={() => !disabled && inputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`
                        p-6 border-2 border-dashed rounded-sm text-center transition-all duration-200 cursor-pointer select-none
                        flex flex-col items-center justify-center gap-2.5
                        ${disabled ? 'opacity-50 cursor-not-allowed bg-[var(--bg-elevated)]' : 'hover:border-[#C59B27] hover:bg-[var(--bg-elevated)]'}
                        ${isDragging ? 'border-[#C59B27] bg-[#C59B27]/10 scale-[1.01]' : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'}
                        ${(error || localError) ? 'border-rose-500/80 bg-rose-500/5' : ''}
                    `}
                >
                    <div className="w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center text-[var(--text-faint)] group-hover:text-[#C59B27] transition-colors">
                        <UploadCloud size={20} />
                    </div>
                    <div>
                        <p className="text-sm font-sans font-semibold text-[var(--text-primary)]">
                            <span className="text-[#C59B27] underline">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-[var(--text-faint)] mt-1 font-sans">
                            {helperText}
                        </p>
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-between p-3.5 rounded-sm border border-[#C59B27]/40 bg-[#C59B27]/5">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded bg-[#C59B27] text-[#0C1017] shrink-0">
                            <FileText size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-sans font-bold text-[var(--text-primary)] truncate max-w-[220px] sm:max-w-md">
                                {currentFileName}
                            </p>
                            {currentFileSize && (
                                <p className="text-[10px] font-mono text-[var(--text-faint)]">
                                    {currentFileSize}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <span className="text-emerald-500 flex items-center gap-1 text-xs font-mono">
                            <CheckCircle2 size={14} />
                            <span className="hidden sm:inline">Ready</span>
                        </span>

                        {!disabled && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onChange) onChange(null);
                                    if (inputRef.current) inputRef.current.value = '';
                                }}
                                className="p-1.5 rounded hover:bg-[var(--bg-elevated)] text-[var(--text-faint)] hover:text-rose-500 transition-colors cursor-pointer"
                                title="Remove file"
                            >
                                <X size={15} />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {localError && (
                <div className="flex items-center gap-1.5 text-xs text-rose-500 font-mono animate-form-shake">
                    <AlertCircle size={13} className="shrink-0" />
                    <span>{localError}</span>
                </div>
            )}
        </div>
    );
};
