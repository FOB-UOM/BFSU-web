/**
 * Supabase Data Connectors for Fluid Forms & Profiles
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 */

import { createClient } from './client.js';

/**
 * Sanitizes user input against protocol poisoning and script injection
 */
export const sanitizeFormField = (value) => {
    if (typeof value !== 'string') return value;
    return value
        // Remove script blocks and their interior contents
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        // Remove style blocks and their interior contents
        .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
        // Remove all remaining HTML tags
        .replace(/<[^>]+>/g, '')
        .trim();
};

/**
 * Validates and normalizes alumni onboarding payload before DB mutation
 */
export const validateAlumniPayload = (data) => {
    const errors = {};

    if (!data.full_name || sanitizeFormField(data.full_name).length < 2) {
        errors.full_name = 'Full name must be at least 2 characters long.';
    }

    if (!data.graduation_year) {
        errors.graduation_year = 'Graduation batch is mandatory.';
    }

    if (!data.department) {
        errors.department = 'Academic department is mandatory.';
    }

    if (!data.current_company || sanitizeFormField(data.current_company).length < 2) {
        errors.current_company = 'Current organization is required.';
    }

    if (!data.current_position || sanitizeFormField(data.current_position).length < 2) {
        errors.current_position = 'Designation/role is required.';
    }

    if (data.linkedin_url) {
        const sanitizedUrl = sanitizeFormField(data.linkedin_url);
        if (sanitizedUrl && !sanitizedUrl.startsWith('https://') && !sanitizedUrl.startsWith('http://')) {
            errors.linkedin_url = 'LinkedIn URL must start with https://';
        }
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

/**
 * Determines if an authenticated user needs alumni onboarding
 */
export const checkAlumniOnboardingNeeded = (profile) => {
    if (!profile) return false;
    
    // An alumni member whose graduation year or directory opt-in has never been configured
    const isAlumniRole = profile.role === 'alumni' || profile.alumni_status === 'eligible';
    const isIncomplete = !profile.graduation_year || profile.directory_opt_in === null || profile.directory_opt_in === undefined;

    return isAlumniRole && isIncomplete;
};

/**
 * Persists alumni credentials to Supabase public.profiles table
 */
export const saveAlumniProfile = async (userId, data, clientOverride = null) => {
    if (!userId) {
        return { data: null, error: new Error('Cannot update profile: User ID is required.') };
    }

    const { isValid, errors } = validateAlumniPayload(data);
    if (!isValid) {
        const errorMsg = Object.values(errors).join(' ');
        return { data: null, error: new Error(errorMsg), validationErrors: errors };
    }

    const supabase = clientOverride || createClient();

    const sanitizedPayload = {
        full_name: sanitizeFormField(data.full_name),
        graduation_year: sanitizeFormField(data.graduation_year),
        department: sanitizeFormField(data.department),
        student_id: data.student_id ? sanitizeFormField(data.student_id) : null,
        current_company: sanitizeFormField(data.current_company),
        current_position: sanitizeFormField(data.current_position),
        industry: data.industry 
            ? (Array.isArray(data.industry) ? data.industry.map(sanitizeFormField).join(', ') : sanitizeFormField(data.industry))
            : null,
        linkedin_url: data.linkedin_url ? sanitizeFormField(data.linkedin_url) : null,
        location: data.location ? sanitizeFormField(data.location) : null,
        directory_opt_in: Boolean(data.directory_opt_in),
        is_mentor_volunteer: Boolean(data.is_mentor_volunteer),
        bio: data.bio ? sanitizeFormField(data.bio) : null,
        alumni_status: 'verified',
        updated_at: new Date().toISOString(),
    };

    try {
        const { data: updatedProfile, error } = await supabase
            .from('profiles')
            .update(sanitizedPayload)
            .eq('id', userId)
            .select()
            .single();

        if (error) {
            // Translate Postgres RLS codes
            if (error.code === '42501') {
                return { data: null, error: new Error('Permission denied: You can only update your own alumni profile.') };
            }
            return { data: null, error };
        }

        return { data: updatedProfile, error: null };
    } catch (err) {
        return { data: null, error: err };
    }
};

/**
 * Generic submission handler for dynamic site forms (event RSVPs, society forms, inquiries)
 */
export const submitGenericForm = async (formType, payload, clientOverride = null) => {
    if (!formType || !payload) {
        return { success: false, error: new Error('Form type and payload are required.') };
    }

    const supabase = clientOverride || createClient();

    // Sanitize all string fields in payload
    const sanitized = {};
    for (const [key, val] of Object.entries(payload)) {
        if (typeof val === 'string') {
            sanitized[key] = sanitizeFormField(val);
        } else if (Array.isArray(val)) {
            sanitized[key] = val.map((v) => (typeof v === 'string' ? sanitizeFormField(v) : v));
        } else {
            sanitized[key] = val;
        }
    }

    try {
        const { data, error } = await supabase
            .from('form_submissions')
            .insert({
                form_type: formType,
                payload: sanitized,
                created_at: new Date().toISOString(),
            })
            .select()
            .single();

        if (error) {
            // If table does not exist or fails, return gracefully
            return { success: false, error };
        }

        return { success: true, data, error: null };
    } catch (err) {
        return { success: false, error: err };
    }
};
