/**
 * Alumni & Student Verification Engine
 * Business Faculty Students' Union (BFSU) • University of Moratuwa
 * 
 * Provides:
 * 1. Instant convocation ledger cross-matching (zero SMTP, zero campus IT dependency)
 * 2. Community Batch Representative routing for unlisted/manual verifications
 * 3. High-definition Google avatar enhancement
 * 4. LinkedIn profile URL sanitizer
 * 5. University student email batch inspection
 */

import { CONVOCATION_LEDGER, BATCH_REPRESENTATIVES, BATCH_METADATA } from '../data/alumniConvocationRegistry.js';
import { createClient } from '../supabase/client.js';

/**
 * Normalizes student index number for canonical matching
 * e.g., ' 189045X ' -> '189045X', '189045x' -> '189045X'
 */
export const normalizeStudentIndex = (rawIndex) => {
    if (!rawIndex || typeof rawIndex !== 'string') return '';
    return rawIndex.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
};

/**
 * Normalizes full or calling name for fuzzy equality check
 */
export const normalizePersonName = (rawName) => {
    if (!rawName || typeof rawName !== 'string') return '';
    return rawName.toLowerCase().replace(/[^a-z0-9]/g, '');
};

/**
 * Instant Convocation Ledger Lookup
 * Checks whether an index number exists in the faculty graduation archives.
 * 
 * @param {string} rawIndex - Student Registration Index (e.g., 189045X)
 * @param {string} [optionalName] - Candidate name for double validation
 * @returns {object} { isMatched, record, matchType, batchRep }
 */
export const matchConvocationLedger = (rawIndex, optionalName = '') => {
    const cleanIndex = normalizeStudentIndex(rawIndex);
    if (!cleanIndex || cleanIndex.length < 5) {
        return { isMatched: false, record: null, matchType: 'none', batchRep: null };
    }

    // Direct exact index match
    const directMatch = CONVOCATION_LEDGER.find(
        entry => normalizeStudentIndex(entry.index_no) === cleanIndex
    );

    if (directMatch) {
        const batchRep = BATCH_REPRESENTATIVES[directMatch.batch] || null;
        return {
            isMatched: true,
            record: directMatch,
            matchType: 'exact_index',
            batchRep
        };
    }

    // Prefix batch match (e.g. index starts with '189' -> Batch 18)
    const yearPrefix = cleanIndex.slice(0, 2);
    const candidateBatchKey = `Batch '${yearPrefix}`;
    const batchRep = BATCH_REPRESENTATIVES[candidateBatchKey] || null;

    // Optional name match within same intake batch
    if (optionalName && candidateBatchKey) {
        const cleanQueryName = normalizePersonName(optionalName);
        const nameMatch = CONVOCATION_LEDGER.find(entry => {
            if (entry.batch !== candidateBatchKey) return false;
            const entryFullName = normalizePersonName(entry.full_name);
            const entryCallingName = normalizePersonName(entry.calling_name);
            return entryFullName.includes(cleanQueryName) || cleanQueryName.includes(entryCallingName);
        });

        if (nameMatch) {
            return {
                isMatched: true,
                record: nameMatch,
                matchType: 'fuzzy_name_batch',
                batchRep
            };
        }
    }

    return {
        isMatched: false,
        record: null,
        matchType: 'unlisted',
        batchRep
    };
};

/**
 * Asynchronous Convocation Ledger Lookup with Supabase RPC & Baseline Fallback
 * First checks local baseline cache, then queries Supabase convocation_records.
 * 
 * @param {string} rawIndex - Student Registration Index (e.g. 189045X)
 * @param {string} [optionalName] - Candidate name for validation
 * @returns {Promise<object>} { isMatched, record, matchType, batchRep }
 */
export const matchConvocationLedgerAsync = async (rawIndex, optionalName = '') => {
    // 1. Try local baseline check first
    const localMatch = matchConvocationLedger(rawIndex, optionalName);
    if (localMatch.isMatched) {
        return localMatch;
    }

    const cleanIndex = normalizeStudentIndex(rawIndex);
    if (!cleanIndex || cleanIndex.length < 5) {
        return localMatch;
    }

    // 2. Query Supabase RPC lookup_convocation_ledger
    try {
        const supabase = createClient();
        const { data, error } = await supabase.rpc('lookup_convocation_ledger', {
            p_student_id: cleanIndex
        });

        if (!error && data?.is_matched && data?.record) {
            const rec = data.record;
            const batchKey = rec.batch?.startsWith("Batch '") ? rec.batch : `Batch '${rec.batch?.replace(/[^0-9]/g, '')}`;
            const batchRep = BATCH_REPRESENTATIVES[batchKey] || null;
            return {
                isMatched: true,
                record: {
                    index_no: rec.student_id,
                    full_name: rec.full_name,
                    calling_name: rec.calling_name || rec.full_name?.split(' ')[0],
                    batch: batchKey,
                    intake_year: rec.intake_year,
                    convocation_year: rec.convocation_year,
                    degree: rec.degree_title,
                    department: rec.department,
                    specialization: rec.specialization,
                    degree_class: rec.degree_class
                },
                matchType: 'supabase_ledger_rpc',
                batchRep
            };
        }
    } catch {
        // Fall back gracefully to local match result on network/config fault
    }

    return localMatch;
};

/**
 * Resolves the designated Batch Representative for community vouching
 */
export const getBatchRepresentative = (batchKey) => {
    if (!batchKey) return null;
    const normalizedKey = batchKey.startsWith("Batch '") 
        ? batchKey 
        : `Batch '${batchKey.replace(/[^0-9]/g, '')}`;
    return BATCH_REPRESENTATIVES[normalizedKey] || null;
};

/**
 * Upgrades standard Google OAuth thumbnail to crisp retina resolution
 * Replaces `=s96-c` with `=s400-c`
 */
export const normalizeGoogleAvatar = (avatarUrl) => {
    if (!avatarUrl || typeof avatarUrl !== 'string') return avatarUrl;
    if (avatarUrl.includes('googleusercontent.com') && avatarUrl.includes('=s96-c')) {
        return avatarUrl.replace('=s96-c', '=s400-c');
    }
    return avatarUrl;
};

/**
 * Validates and extracts public LinkedIn handle
 */
export const sanitizeLinkedInUrl = (rawUrl) => {
    if (!rawUrl || typeof rawUrl !== 'string') return '';
    const trimmed = rawUrl.trim();
    if (!trimmed) return '';

    // Handle full URL or raw slug (e.g. 'in/username' or 'username')
    if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
        return trimmed;
    }
    const cleanSlug = trimmed.replace(/^linkedin\.com\/in\//i, '').replace(/^in\//i, '').replace(/^\//, '');
    return `https://www.linkedin.com/in/${cleanSlug}`;
};

/**
 * Inspects a student email to detect active @uom.lk domain and intake batch
 */
export const inspectUniversityEmail = (email) => {
    if (!email || typeof email !== 'string') {
        return { isUomEmail: false, batch: null, isEligibleStudent: false };
    }
    const cleanEmail = email.trim().toLowerCase();
    const isUom = cleanEmail.endsWith('@uom.lk') || cleanEmail.endsWith('@mrt.ac.lk');

    if (!isUom) {
        return { isUomEmail: false, batch: null, isEligibleStudent: false };
    }

    // Try to extract 2-digit batch year from beginning of email (e.g., 214012b@uom.lk)
    const match = cleanEmail.match(/^([0-9]{2})[0-9]{4}/);
    const batchYear = match ? match[1] : null;
    const batchKey = batchYear ? `Batch '${batchYear}` : null;
    const meta = batchKey ? BATCH_METADATA[batchKey] : null;

    return {
        isUomEmail: true,
        batch: batchKey,
        batchMeta: meta,
        isEligibleStudent: meta ? meta.status === 'undergraduate' : true
    };
};
