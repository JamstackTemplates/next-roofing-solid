export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const roofingFaq: readonly FaqItem[] = [
  {
    id: 'inspection-scope',
    question: 'What is included in a roof inspection?',
    answer:
      'A senior estimator walks the roof (or flies a high-resolution inspection drone on steep slate), checks attic ventilation and decking moisture where accessible, photographs every flashing point, and sends a written condition report with repair or replacement options.',
  },
  {
    id: 'square-pricing',
    question: 'What is a "roofing square" in your guide pricing?',
    answer:
      'One roofing square equals 100 square feet of roof surface. A typical 2,000 sq ft home has between 22 and 32 squares depending on roof pitch, eaves, and dormers. Final quotes are written only after an on-site measurement.',
  },
  {
    id: 'rain-season',
    question: 'Can you replace a roof in the rainy season?',
    answer:
      'Yes. We stage tear-offs section by section and dry-in exposed decking with self-adhering ice-and-water membrane and synthetic underlayment before rain arrives, checking the local forecast before opening any slope.',
  },
  {
    id: 'tear-off-cleanup',
    question: 'How do you protect landscaping and clean up nails?',
    answer:
      'We drape breathable canvas over shrubs and siding, stage debris chutes directly into roll-off bins, and run magnetic rolling sweeps across driveways, walkways, and lawns at the end of every workday.',
  },
  {
    id: 'warranty-coverage',
    question: 'How do material and workmanship warranties differ?',
    answer:
      'Material coverage comes from the manufacturer. Workmanship coverage applies to installation. Ask for the written terms for your roof system before work starts.',
  },
];
