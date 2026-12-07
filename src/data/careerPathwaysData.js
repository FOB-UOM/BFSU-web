// ─────────────────────────────────────────────────────────────────────────────
// CAREER PATHWAYS — typical graduate roles and industry directions for each
// BBSc (Hons) specialisation (BA, BPM, FSM). Grounded in each department's
// verified curriculum focus areas, minors, and academic affiliations.
// Plain data only: do NOT import anything in this file.
// ─────────────────────────────────────────────────────────────────────────────

export const careerPathways = [
    {
        code: 'BA',
        name: 'Business Analytics',
        department: 'Department of Decision Sciences',
        deptSlug: 'ds',
        summary:
            'Turns large operational, commercial and financial datasets into forecasts, optimisation models and executive decisions.',
        roles: [
            'Data Analyst & Business Intelligence (BI) Analyst',
            'Data Scientist / Machine Learning Analyst',
            'Quantitative & Risk Analyst',
            'Operations Research & Demand Planning Analyst',
            'Marketing, Pricing & Customer Insights Analyst',
        ],
        sectors: ['Banking & FinTech', 'Telecommunications', 'Apparel & Manufacturing Analytics', 'Consulting & Tech'],
        alignment: 'Aligned with Predictive Analytics, Econometrics, Optimization and optional Quantitative Finance (QF) or Enterprise Systems (ES) minors.',
    },
    {
        code: 'BPM',
        name: 'Business Process Management',
        department: 'Department of Management of Technology',
        deptSlug: 'mot',
        summary:
            'Connects business operations with enterprise software, designing leaner workflows, ERP rollouts and digital transformation initiatives.',
        roles: [
            'Business Process Analyst & Business Excellence Associate',
            'ERP / SAP / Enterprise Systems Consultant',
            'IT Business Analyst & Product Operations Analyst',
            'Supply Chain, Logistics & Operations Analyst',
            'Digital Transformation & Project Management Associate',
        ],
        sectors: ['Enterprise Software & ERP Consulting', 'Logistics & Supply Chain', 'Conglomerates & Manufacturing', 'Shared Services & BPO'],
        alignment: 'Aligned with Process Re-engineering, Enterprise Systems, Digital Transformation and the Enterprise Resource Planning (ERP) minor.',
    },
    {
        code: 'FSM',
        name: 'Financial Services Management',
        department: 'Department of Industrial Management',
        deptSlug: 'im',
        summary:
            'Combines corporate finance, capital markets and financial technology for roles across investment, banking and corporate treasury.',
        roles: [
            'Corporate Finance & Financial Analyst',
            'Investment, Equity Research & Portfolio Associate',
            'Credit, Market & Enterprise Risk Analyst',
            'Commercial Banking & Management Trainee',
            'FinTech, Payments & Financial Operations Associate',
        ],
        sectors: ['Commercial & Investment Banking', 'Capital Markets & Asset Management', 'Insurance & FinTech', 'Corporate Treasury & Advisory'],
        alignment: 'Aligned with Corporate Finance, Capital Markets, FinTech and the CFA Institute University Affiliation Program.',
    },
];
