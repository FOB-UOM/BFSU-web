// ─────────────────────────────────────────────────────────────────────────────
// CAREER PATHWAYS — typical graduate roles and industry directions for each
// BBSc (Hons) specialisation (BA, BPM, FSM). Grounded in each department's
// verified curriculum focus areas, minors, and academic affiliations.
// Plain data only: do NOT import anything in this file.
// ─────────────────────────────────────────────────────────────────────────────

export const careerPathways = [
    {
        code: 'BA',
        skills: 'Use SQL to combine data, test forecasts against past results and explain uncertainty in charts.',
        project: 'Forecast demand for a campus café. Compare your forecast with a simple weekly average and explain the largest errors.',
        qualification: 'Compare business intelligence certifications that assess data modelling, reporting and visualisation.',
        name: 'Business Analytics',
        department: 'Department of Decision Sciences',
        deptSlug: 'ds',
        summary:
            'Use data to forecast demand, compare options and help teams make decisions.',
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
        skills: 'Map how a request moves between teams, identify delays and document requirements for an enterprise system.',
        project: 'Trace a student society purchase from request to payment. Redraw the process with fewer handovers and estimate the time saved.',
        qualification: 'Explore process improvement credentials such as Lean Six Sigma or training in enterprise resource planning systems.',
        name: 'Business Process Management',
        department: 'Department of Management of Technology',
        deptSlug: 'mot',
        summary:
            'Study how people and systems work together and design better ways to deliver a product or service.',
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
        skills: 'Read financial statements, build cash flow models and explain how changes in assumptions affect risk.',
        project: 'Use a published annual report to model how a change in borrowing costs could affect a company’s cash flow.',
        qualification: 'Explore the CFA programme for investment analysis or professional accountancy qualifications for reporting and management accounting.',
        name: 'Financial Services Management',
        department: 'Department of Industrial Management',
        deptSlug: 'im',
        summary:
            'Assess how businesses raise money, manage risk and make investment decisions.',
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
