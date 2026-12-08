export const machinistCourse = {
  // `id` / `slug` is the canonical course slug.
  // Note: this is distinct from the URL trade slug (`machinists`) used for guides and practice endpoints.
  id: 'machinist-429a',
  slug: 'machinist-429a',
  title: 'Machinist Certification Exam Prep',
  subtitle: 'Complete study guide — Red Seal Interprovincial Exam, 135 questions',
  trade: 'Machinist',
  tradeCode: '429A',
  price: 4999,
  currency: 'CAD',
  totalChapters: 33, // estimate; recalculate from parts at final assembly
  totalQuestions: 135,
  passingMark: 70,
  examFormat: '135 multiple-choice questions (4 options each)',

  features: [
    "Covers all 8 Major Work Activities (MWA) of the Red Seal standard",
    "Master glossary and trade acronyms for exam reference",
    "Lathes, milling machines, drill presses, saws and precision grinders explained step by step",
    "CNC programming, setup and operation with G-code and offset examples",
    "Speeds, feeds, measurement and shop math drills with worked solutions",
    "Mock exam and exam strategy based on the 135-question Red Seal exam"
  ],

  meta: {
    trade: 'Machinist',
    redSealCode: '72100 (429A)',
    seoTitle: 'Machinist Red Seal Exam Prep — 72100 (429A) Study Guide',
    seoDescription: 'Prepare for the Machinist Red Seal exam with focused study content, exam weighting, and practical practice resources for Trade 72100 (429A).',
    seoKeywords: 'Machinist, 72100 (429A), 72100 (429A) practice exam, Machinist Red Seal exam, 72100 (429A) exam prep, Machinist Red Seal practice test, General Machinist practice test, Machinist certification Canada, Machinist apprenticeship exam, Machinist study guide, Machinist practice questions, Machinist mock exam, Red Seal machinist exam, General Machinist 429A exam, Red Seal exam preparation, Red Seal practice exam, Red Seal practice questions, Red Seal certification, Canada trade certification, Trade exam prep, Apprenticeship exam preparation, Red Seal study guide, Red Seal mock exam, Pass your Red Seal exam',
    ogImage: '/course-images/og/machinist.png',
    totalExamQuestions: 135,
    apprenticeshipLevels: 4,
    totalHours: 7200,
    version: '2024',
    lastUpdated: '2026',
  },

  parts: [
    // PARTS WILL BE INSERTED HERE
  ]
};

export default machinistCourse;