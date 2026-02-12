import { Policy, Amendment, Update } from '../types';

export const mockPolicies: Policy[] = [
  {
    id: '1',
    title: 'PM-YASASVI Scholarship Scheme',
    summary: 'Financial assistance for OBC, EBC, and DNT students in classes 9 and 10 to support quality education.',
    tags: ['Education', 'Scholarship'],
    lastUpdated: 'Jan 2026',
    category: 'Education',
    overview: 'The PM-YASASVI (Prime Minister - Young Achievers Scholarship Award Scheme for Vibrant India) aims to provide financial assistance to students from OBC, EBC, and DNT categories studying in classes 9 and 10.',
    eligibility: [
      'Students belonging to OBC, EBC, and DNT categories',
      'Currently enrolled in class 9 or 10',
      'Family annual income should not exceed ₹2.5 lakh',
      'Must have secured at least 60% marks in previous class'
    ],
    benefits: [
      '₹75,000 per year for class 9 students',
      '₹1,25,000 per year for class 10 students',
      'Direct benefit transfer to student account',
      'Coverage of tuition and hostel fees'
    ],
    documentsRequired: [
      'Aadhaar card',
      'Income certificate',
      'Caste certificate',
      'Previous year mark sheet',
      'Bank account details',
      'School enrollment certificate'
    ],
    applicationProcess: [
      'Visit the official portal: yet.nta.ac.in',
      'Register with valid email and mobile number',
      'Fill in personal and academic details',
      'Upload required documents',
      'Submit application and note the application number',
      'Appear for the entrance test if applicable'
    ],
    officialLink: 'https://yet.nta.ac.in',
    source: 'Ministry of Social Justice & Empowerment',
    amendments: [
      {
        id: 'a1',
        date: 'Dec 2024',
        title: '2024 Amendment',
        changes: [
          'Income limit increased from ₹2 lakh to ₹2.5 lakh',
          'Age criteria relaxed for DNT category students',
          'Added provision for lateral entry candidates'
        ]
      },
      {
        id: 'a2',
        date: 'Jun 2022',
        title: '2022 Amendment',
        changes: [
          'Scheme expanded to include DNT category',
          'Scholarship amount increased by 20%'
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Startup India Seed Fund Scheme',
    summary: 'Financial assistance to startups for proof of concept, prototype development, and market entry.',
    tags: ['Startups', 'Employment'],
    lastUpdated: 'Feb 2026',
    category: 'Startups',
    overview: 'The Startup India Seed Fund Scheme (SISFS) provides financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.',
    eligibility: [
      'Startup must be DPIIT recognized',
      'Incorporated not more than 2 years ago',
      'Must have innovative business idea or technology',
      'Not received more than ₹10 lakh of monetary support from Government'
    ],
    benefits: [
      'Up to ₹20 lakh for proof of concept validation',
      'Up to ₹50 lakh for prototype development and market entry',
      'Mentorship from industry experts',
      'Access to incubator network'
    ],
    documentsRequired: [
      'Certificate of Incorporation',
      'DPIIT Recognition Number',
      'Business plan and pitch deck',
      'Details of founding team',
      'Bank account details',
      'GST Registration (if applicable)'
    ],
    applicationProcess: [
      'Visit Startup India portal',
      'Get DPIIT recognition if not already recognized',
      'Identify eligible incubator from the list',
      'Submit proposal to the incubator',
      'Present pitch to the evaluation committee',
      'Receive seed funding upon approval'
    ],
    officialLink: 'https://www.startupindia.gov.in',
    source: 'Department for Promotion of Industry and Internal Trade',
    amendments: [
      {
        id: 'a3',
        date: 'Jan 2024',
        title: '2024 Update',
        changes: [
          'Extended scheme validity till 2026',
          'Increased number of incubators to 350',
          'Added focus on green technology startups'
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Ayushman Bharat PM-JAY',
    summary: 'Health protection coverage of ₹5 lakh per family per year for secondary and tertiary care hospitalization.',
    tags: ['Healthcare'],
    lastUpdated: 'Jan 2026',
    category: 'Healthcare',
    overview: 'Pradhan Mantri Jan Arogya Yojana (PM-JAY) is the world\'s largest health assurance scheme providing coverage of ₹5 lakh per family per year for secondary and tertiary care hospitalization.',
    eligibility: [
      'Families identified as per SECC 2011 database',
      'Belong to deprived and vulnerable population',
      'No restriction on family size, age, or gender',
      'Pre-existing conditions covered from day one'
    ],
    benefits: [
      'Coverage of ₹5 lakh per family per year',
      'Cashless treatment at empanelled hospitals',
      'Coverage for 3 days pre-hospitalization',
      'Coverage for 15 days post-hospitalization',
      'Covers 1,949 procedures including COVID-19 treatment'
    ],
    documentsRequired: [
      'Aadhaar card',
      'Ration card',
      'Mobile number for registration',
      'Any government-issued ID proof'
    ],
    applicationProcess: [
      'Check eligibility on pmjay.gov.in',
      'Visit nearest Common Service Centre',
      'Provide Aadhaar and mobile number',
      'Receive Ayushman Card',
      'Visit any empanelled hospital for cashless treatment'
    ],
    officialLink: 'https://pmjay.gov.in',
    source: 'National Health Authority'
  },
  {
    id: '4',
    title: 'PM Kisan Samman Nidhi',
    summary: 'Income support of ₹6,000 per year to all farmer families in three equal installments.',
    tags: ['Farmers'],
    lastUpdated: 'Dec 2025',
    category: 'Farmers',
    overview: 'PM-KISAN provides income support to all landholding farmers\' families, subject to certain exclusions, with ₹6,000 per year paid in three equal installments of ₹2,000 each.',
    eligibility: [
      'All landholding farmer families',
      'Must have cultivable land',
      'Institutional landholders not eligible',
      'Farmers who pay income tax are excluded'
    ],
    benefits: [
      '₹6,000 per year directly to bank account',
      'Paid in three installments of ₹2,000',
      'No limit on land size',
      'Direct Benefit Transfer (DBT)'
    ],
    documentsRequired: [
      'Aadhaar card',
      'Bank account details (with IFSC)',
      'Land ownership documents',
      'Mobile number'
    ],
    applicationProcess: [
      'Visit pmkisan.gov.in',
      'Click on "Farmers Corner"',
      'Register with Aadhaar number',
      'Fill in required details',
      'Submit land records',
      'Verification by local revenue officials'
    ],
    officialLink: 'https://pmkisan.gov.in',
    source: 'Ministry of Agriculture & Farmers Welfare'
  },
  {
    id: '5',
    title: 'Stand Up India Scheme',
    summary: 'Bank loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs.',
    tags: ['Women Welfare', 'Employment'],
    lastUpdated: 'Feb 2026',
    category: 'Women Welfare',
    overview: 'Stand Up India Scheme facilitates bank loans between ₹10 lakh and ₹1 crore to at least one Scheduled Caste or Scheduled Tribe borrower and at least one woman borrower per bank branch for setting up greenfield enterprises.',
    eligibility: [
      'SC/ST and/or Women entrepreneurs above 18 years',
      'Loan for greenfield project only',
      'In manufacturing, services, agri-allied or trading sector',
      'Non-individual enterprises must have 51% shareholding and controlling stake'
    ],
    benefits: [
      'Loans from ₹10 lakh to ₹1 crore',
      'Margin money requirement: 25% for OBC category',
      'Repayment period up to 7 years',
      'Moratorium period up to 18 months'
    ],
    documentsRequired: [
      'Identity and address proof',
      'Caste certificate (for SC/ST)',
      'Project report',
      'Quotation from suppliers',
      'Bank account statements',
      'Educational qualifications'
    ],
    applicationProcess: [
      'Prepare detailed project report',
      'Visit www.standupmitra.in portal',
      'Fill online application form',
      'Submit to bank branch',
      'Attend bank interview',
      'Complete loan formalities upon approval'
    ],
    officialLink: 'https://www.standupmitra.in',
    source: 'Ministry of Finance'
  },
  {
    id: '6',
    title: 'National Pension Scheme for Traders',
    summary: 'Pension scheme for small shopkeepers and self-employed persons with monthly pension of ₹3,000 after 60 years.',
    tags: ['Employment', 'Senior Citizens'],
    lastUpdated: 'Jan 2026',
    category: 'Senior Citizens',
    overview: 'National Pension Scheme for Shopkeepers, Traders and Self-Employed Persons (NPS Traders) is a government-backed pension scheme for small traders with a monthly pension of ₹3,000 after 60 years of age.',
    eligibility: [
      'Engaged in trading and related activities',
      'Age between 18 and 40 years',
      'Annual turnover not exceeding ₹1.5 crore',
      'Not covered under EPF/ESIC/NPS schemes',
      'Not an income tax payer'
    ],
    benefits: [
      'Assured monthly pension of ₹3,000 after 60',
      'Family pension in case of death',
      'Affordable contribution based on age',
      'Government co-contribution'
    ],
    documentsRequired: [
      'Aadhaar card',
      'Bank account with IFSC',
      'GST registration details (if applicable)',
      'Shop Act License or Udyog Aadhaar',
      'Mobile number'
    ],
    applicationProcess: [
      'Visit maandhan.in portal',
      'Or approach nearest CSC',
      'Complete enrollment with Aadhaar',
      'Make first contribution',
      'Receive acknowledgment and PRAN number'
    ],
    officialLink: 'https://maandhan.in',
    source: 'Ministry of Labour and Employment'
  }
];

export const mockUpdates: Update[] = [
  {
    id: 'u1',
    title: 'New Guidelines Released for PM-YASASVI 2026',
    source: 'Press Information Bureau',
    date: '10 Feb 2026',
    summary: 'The Ministry has released comprehensive guidelines for PM-YASASVI scholarship scheme for the academic year 2026-27. Application portal to open from March 1, 2026.',
    tag: 'Amendment',
    policyId: '1'
  },
  {
    id: 'u2',
    title: 'Ayushman Bharat Coverage Extended to New Districts',
    source: 'National Health Authority',
    date: '8 Feb 2026',
    summary: '125 new hospitals across 50 districts empanelled under PM-JAY. Total empanelled hospitals now exceed 27,000 nationwide.',
    tag: 'New Policy',
    policyId: '3'
  },
  {
    id: 'u3',
    title: 'PM-KISAN 16th Installment Released',
    source: 'Ministry of Agriculture',
    date: '5 Feb 2026',
    summary: 'The 16th installment of ₹2,000 has been credited to beneficiary accounts. Over 9.5 crore farmers received the benefit.',
    tag: 'Notice',
    policyId: '4'
  },
  {
    id: 'u4',
    title: 'Startup India Seed Fund: New Incubators Added',
    source: 'DPIIT',
    date: '3 Feb 2026',
    summary: '25 new incubators added to the SISFS network, expanding reach to tier-2 and tier-3 cities. Total count now at 372 incubators.',
    tag: 'Amendment',
    policyId: '2'
  },
  {
    id: 'u5',
    title: 'Stand Up India Scheme Extended Till 2030',
    source: 'Ministry of Finance',
    date: '1 Feb 2026',
    summary: 'Cabinet approves extension of Stand Up India Scheme till 2030 with enhanced benefits and simplified application process.',
    tag: 'New Policy',
    policyId: '5'
  }
];

export const interests = [
  'Education',
  'Employment',
  'Startups',
  'Women Welfare',
  'Farmers',
  'Healthcare',
  'Senior Citizens',
  'Housing',
  'Digital India',
  'Skill Development'
];

export const occupations = [
  'Student',
  'Employed (Private)',
  'Employed (Government)',
  'Self-Employed',
  'Business Owner',
  'Farmer',
  'Unemployed',
  'Retired',
  'Homemaker'
];

export const states = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];
