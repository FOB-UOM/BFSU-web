-- ==============================================================================
-- Migration: 20261002000000_convocation_ledger_and_alumni_verification.sql
-- 
-- Aligns alumni identity, convocation archives, and batch verification with
-- existing FOB schemas:
-- 1. Adds inaugural & historical intakes (Batch 17, 18, 19) to academic_intakes
-- 2. Links departmental cohorts (B17-DS, B18-IM, etc.) to department_cohorts
-- 3. Creates public.convocation_records master ledger for zero-friction verification
-- 4. Exposes lookup_convocation_record RPC function for atomic matching
-- ==============================================================================

-- 1. Ensure Historical Academic Intakes (Batch 17, Batch 18, Batch 19) exist
INSERT INTO public.academic_intakes (faculty_id, batch_name, enrollment_year, expected_graduation_year, is_graduated, notes)
VALUES
    ((SELECT id FROM public.faculties WHERE code = 'FOB'), 'Batch 17', 2017, 2021, true, 'Inaugural FOB Cohort (BMICH 41st/42nd Convocation)'),
    ((SELECT id FROM public.faculties WHERE code = 'FOB'), 'Batch 18', 2018, 2022, true, '43rd General Convocation Cohort'),
    ((SELECT id FROM public.faculties WHERE code = 'FOB'), 'Batch 19', 2019, 2023, true, '44th/45th General Convocation Cohort')
ON CONFLICT (batch_name) DO UPDATE
SET 
    is_graduated = true,
    notes = COALESCE(public.academic_intakes.notes, EXCLUDED.notes);

-- 2. Generate Department Cohorts for Batches 17, 18, 19, 20, 21
INSERT INTO public.department_cohorts (intake_id, department_id, cohort_code, cohort_name)
SELECT 
    i.id, d.id, 
    CONCAT(REPLACE(i.batch_name, 'atch ', ''), '-', d.code),
    CONCAT(i.batch_name, ' ', d.name)
FROM public.academic_intakes i
CROSS JOIN public.departments d
WHERE i.batch_name IN ('Batch 17', 'Batch 18', 'Batch 19', 'Batch 20', 'Batch 21')
ON CONFLICT (cohort_code) DO NOTHING;

-- 3. Master Convocation Records Ledger Table
CREATE TABLE IF NOT EXISTS public.convocation_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT UNIQUE NOT NULL, -- Normalized e.g. '189045X' (matches profiles.student_id)
    full_name TEXT NOT NULL,
    calling_name TEXT,
    intake_id UUID NOT NULL REFERENCES public.academic_intakes(id) ON DELETE CASCADE,
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    cohort_id UUID REFERENCES public.department_cohorts(id) ON DELETE SET NULL,
    specialization TEXT NOT NULL, -- 'Business Analytics', 'Business Process Management', 'Financial Analytics', 'Financial Services Management'
    degree_title TEXT DEFAULT 'Bachelor of Business Science Honours' NOT NULL,
    degree_class TEXT, -- 'First Class Honours', 'Second Class Upper Division', etc.
    convocation_name TEXT NOT NULL, -- e.g. '43rd General Convocation', '46th General Convocation'
    convocation_year INTEGER NOT NULL, -- 2021, 2022, 2023, 2025
    is_claimed BOOLEAN DEFAULT false NOT NULL,
    claimed_profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    claimed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indexes for lightning fast lookups
CREATE INDEX IF NOT EXISTS idx_convocation_records_student_id ON public.convocation_records(student_id);
CREATE INDEX IF NOT EXISTS idx_convocation_records_intake_id ON public.convocation_records(intake_id);
CREATE INDEX IF NOT EXISTS idx_convocation_records_claimed_profile ON public.convocation_records(claimed_profile_id);

-- Enable RLS
ALTER TABLE public.convocation_records ENABLE ROW LEVEL SECURITY;

-- Policy 1: Verification lookups are publicly viewable
DROP POLICY IF EXISTS "Convocation records are viewable for verification" ON public.convocation_records;
CREATE POLICY "Convocation records are viewable for verification"
ON public.convocation_records FOR SELECT
USING (true);

-- Policy 2: Authenticated users can claim their own record
DROP POLICY IF EXISTS "Users can claim their own convocation record" ON public.convocation_records;
CREATE POLICY "Users can claim their own convocation record"
ON public.convocation_records FOR UPDATE
TO authenticated
USING (
    claimed_profile_id IS NULL OR claimed_profile_id = auth.uid()
)
WITH CHECK (
    claimed_profile_id = auth.uid()
);

-- Policy 3: Union executives and admins can manage ledger records
DROP POLICY IF EXISTS "Union executives and admins can manage convocation records" ON public.convocation_records;
CREATE POLICY "Union executives and admins can manage convocation records"
ON public.convocation_records FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.profiles 
        WHERE profiles.id = auth.uid() 
        AND profiles.role IN ('union_exec', 'admin')
    )
);

-- 4. Atomic RPC Lookup Function for Zero-Friction Verification
CREATE OR REPLACE FUNCTION public.lookup_convocation_ledger(
    p_student_id TEXT
)
RETURNS JSONB AS $$
DECLARE
    v_clean_index TEXT;
    v_result JSONB;
BEGIN
    -- Strip punctuation, whitespace and normalize to uppercase
    v_clean_index := UPPER(REGEXP_REPLACE(TRIM(p_student_id), '[^A-Za-z0-9]', '', 'g'));
    
    IF v_clean_index IS NULL OR LENGTH(v_clean_index) < 4 THEN
        RETURN jsonb_build_object('is_matched', false, 'record', NULL);
    END IF;

    SELECT jsonb_build_object(
        'is_matched', true,
        'record', jsonb_build_object(
            'id', c.id,
            'student_id', c.student_id,
            'full_name', c.full_name,
            'calling_name', c.calling_name,
            'batch', i.batch_name,
            'intake_year', i.enrollment_year,
            'department', d.name,
            'department_code', d.code,
            'specialization', c.specialization,
            'degree_title', c.degree_title,
            'degree_class', c.degree_class,
            'convocation_name', c.convocation_name,
            'convocation_year', c.convocation_year,
            'is_claimed', c.is_claimed
        )
    )
    INTO v_result
    FROM public.convocation_records c
    JOIN public.academic_intakes i ON c.intake_id = i.id
    LEFT JOIN public.departments d ON c.department_id = d.id
    WHERE UPPER(c.student_id) = v_clean_index
    LIMIT 1;

    IF v_result IS NOT NULL THEN
        RETURN v_result;
    ELSE
        RETURN jsonb_build_object('is_matched', false, 'record', NULL);
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

