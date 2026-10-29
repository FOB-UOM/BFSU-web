/**
 * Faculty of Business (FOB) Convocation Master Ledger & Batch Directory
 * University of Moratuwa, Sri Lanka
 * 
 * Historical Context:
 * - Faculty established: 2017
 * - Graduated Batches: Batch 17 (~2021), Batch 18 (~2022), Batch 19 (~2023), Batch 20 (Dec 2025 BMICH 46th Convocation)
 * - Undergraduate Batches: Batch 21 (Final Year), Batch 22, Batch 23, Batch 24
 * - Specializations: Business Analytics, Business Process Management, Financial Analytics, Financial Services Management
 * 
 * Data Integrity Note:
 * - Real alumni records are dynamically synchronized from the Supabase database.
 * - No fake or hardcoded mock student records are permitted.
 */

export const BATCH_METADATA = {
    "Batch '17": {
        intake_year: 2017,
        grad_year: 2021,
        convocation: '41st/42nd General Convocation',
        status: 'graduated',
        label: "Batch '17 (Inaugural FOB Cohort)",
        specializations: ['Business Analytics', 'Business Process Management', 'Financial Analytics']
    },
    "Batch '18": {
        intake_year: 2018,
        grad_year: 2022,
        convocation: '43rd General Convocation',
        status: 'graduated',
        label: "Batch '18",
        specializations: ['Business Analytics', 'Business Process Management', 'Financial Analytics']
    },
    "Batch '19": {
        intake_year: 2019,
        grad_year: 2023,
        convocation: '44th/45th General Convocation',
        status: 'graduated',
        label: "Batch '19",
        specializations: ['Business Analytics', 'Business Process Management', 'Financial Analytics']
    },
    "Batch '20": {
        intake_year: 2020,
        grad_year: 2025,
        convocation: '46th General Convocation (Dec 2025, BMICH)',
        status: 'graduated',
        label: "Batch '20 (First FSM Cohort Conferred)",
        specializations: ['Business Analytics', 'Business Process Management', 'Financial Services Management']
    },
    "Batch '21": {
        intake_year: 2021,
        grad_year: 2026,
        convocation: 'Upcoming 47th General Convocation',
        status: 'undergraduate',
        label: "Batch '21 (Final Year)",
        specializations: ['Business Analytics', 'Business Process Management', 'Financial Services Management']
    },
    "Batch '22": {
        intake_year: 2022,
        grad_year: 2027,
        convocation: 'In Progress',
        status: 'undergraduate',
        label: "Batch '22",
        specializations: ['Business Analytics', 'Business Process Management', 'Financial Services Management']
    },
    "Batch '23": {
        intake_year: 2023,
        grad_year: 2028,
        convocation: 'In Progress',
        status: 'undergraduate',
        label: "Batch '23",
        specializations: ['Business Science Core']
    },
    "Batch '24": {
        intake_year: 2024,
        grad_year: 2029,
        convocation: 'In Progress',
        status: 'undergraduate',
        label: "Batch '24 (Freshman Cohort)",
        specializations: ['Business Science Core']
    }
};

/**
 * Designated Batch Representatives
 * Synchronized live from public.batch_representatives and public.profiles.
 * Empty by default until real representative appointments are confirmed.
 */
export const BATCH_REPRESENTATIVES = {};

/**
 * Verified Convocation Master Ledger
 * Real records are queried dynamically from the Supabase public.convocation_records table.
 * Strictly no mock or fake names.
 */
export const CONVOCATION_LEDGER = [];
