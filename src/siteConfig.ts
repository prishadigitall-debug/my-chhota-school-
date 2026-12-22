export type ProgramName = 'Playgroup' | 'Nursery' | 'Kindergarten';

export type GalleryCategory = 'All' | 'Classroom' | 'Creative' | 'Outdoor';

export interface GalleryItem {
  id: string;
  slotPath: string;
  imageSrc: string | null;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  momentLabel: string;
}

/**
 * Replaceable asset slots & school configuration.
 * Drop real campus images into ./public/assets/ and swap `imageSrc` values below
 * to the matching `./assets/...` relative path for static hosting.
 */
export const SCHOOL_CONFIG = {
  name: 'My Chhota School',
  shortLocation: 'Kharabwadi, Chakan',
  landmark: 'Near Sara Sanskruti',
  addressLine: 'Near Sara Sanskruti, Kharabwadi, Chakan, Pune, Maharashtra – 410501',
  phoneDisplay: '+91 99601 64601',
  phoneHref: 'tel:+919960164601',
  whatsappNumber: '919960164601',
  whatsappHeroUrl:
    'https://wa.me/919960164601?text=Hello%20My%20Chhota%20School%2C%20I%20would%20like%20admission%20details%20for%20Kharabwadi%2C%20Chakan.',
  visitHours: 'Mon – Sat · 9:30 AM – 1:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Sara+Sanskruti+Kharabwadi+Chakan+Pune+Maharashtra+410501&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sara+Sanskruti+Kharabwadi+Chakan+Pune+Maharashtra+410501',

  // Optional: Paste a Google Apps Script / Form webhook URL to log enquiries automatically.
  // Leave empty to use instant WhatsApp enquiry handoff only.
  googleScriptWebhookUrl: '',

  // Optional: Paste an Instagram Reel or YouTube embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)
  campusReelEmbedUrl: '',

  // Principal & Leadership details
  principal: {
    photoUrl: '/principal.jpg',
    name: 'Manisha Yadav',
    designation: 'Principal',
    // Optional: Add Manisha Yadav's approved short welcome message here when finalized.
    welcomeMessage: '',
    values: [
      'Play, Learn, Grow',
      'Safe & Caring Environment',
      'Holistic Development',
      'Bright Future',
    ],
  },

  socials: {
    instagram: 'https://www.instagram.com/mychhotaschoolchakan/',
    facebook: '', // Replace with Facebook Page URL when live
    youtube: '', // Replace with YouTube Channel URL when live
  },

  assets: {
    logoSlotPath: '/logo.png',
    heroSlotPath: './assets/campus-hero.jpg',
    heroImage: '/src/assets/images/campus_hero_1797937468254.jpg',
  },

  credit: 'Crafted by PRISHA DIGITAL',
} as const;

export interface ProgramItem {
  id: string;
  name: ProgramName;
  indexLabel: string;
  ageRange: string;
  focusLine: string;
  description: string;
  highlights: string[];
  accentHex: string;
  accentBgClass: string;
  accentTextClass: string;
  topBarClass: string;
  ctaLabel: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'playgroup',
    name: 'Playgroup',
    indexLabel: '01',
    ageRange: 'Early Learners · Gentle Settling',
    focusLine: 'First social routines',
    description:
      'First social routines, sensory exploration, and guided play in a calm, comforting classroom where little ones feel safe away from home.',
    highlights: [
      'Warm settling-in pace with caring teachers',
      'Tactile play, stacking, and motor coordination',
      'Simple songs, greetings, and sharing habits',
    ],
    accentHex: '#F47B12',
    accentBgClass: 'bg-tangerine-soft',
    accentTextClass: 'text-tangerine-ink',
    topBarClass: 'bg-tangerine',
    ctaLabel: 'Enquire for Playgroup',
  },
  {
    id: 'nursery',
    name: 'Nursery',
    indexLabel: '02',
    ageRange: 'Foundation Stage · Guided Discovery',
    focusLine: 'Language & creative expression',
    description:
      'Language readiness, early numeracy, creative arts, and confidence building through hands-on themes and joyful small-group activities.',
    highlights: [
      'Everyday English vocabulary and phonics play',
      'Counting, shapes, and sorting with wooden aids',
      'Color, clay, storytelling, and peer participation',
    ],
    accentHex: '#0B4FA2',
    accentBgClass: 'bg-royal-blue-soft',
    accentTextClass: 'text-royal-blue',
    topBarClass: 'bg-royal-blue',
    ctaLabel: 'Enquire for Nursery',
  },
  {
    id: 'kindergarten',
    name: 'Kindergarten',
    indexLabel: '03',
    ageRange: 'Primary Prep · School Readiness',
    focusLine: 'Structured curiosity',
    description:
      'Structured school readiness, group collaboration, and problem-solving that prepare children happily and independently for primary school.',
    highlights: [
      'Pre-reading fluency, writing grip, and number sense',
      'Group projects, turn-taking, and clear speaking',
      'Independent classroom routines and curiosity',
    ],
    accentHex: '#FFC800',
    accentBgClass: 'bg-sunshine-soft',
    accentTextClass: 'text-[#6B5200]',
    topBarClass: 'bg-sunshine',
    ctaLabel: 'Enquire for Kindergarten',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'activity-1',
    slotPath: './assets/activity-1.jpg',
    imageSrc: '/src/assets/images/activity_sensory_1797937469496.jpg',
    alt: 'Young children sorting wooden stacking rings and sensory cups on a sunlit table',
    caption: 'Sensory sorting and fine-motor play',
    category: 'Classroom',
    momentLabel: 'Morning Discovery',
  },
  {
    id: 'activity-2',
    slotPath: './assets/activity-2.jpg',
    imageSrc: '/src/assets/images/activity_art_1797937468487.jpg',
    alt: 'Preschool children painting with washable watercolors at a low wooden table',
    caption: 'Creative painting and color exploration',
    category: 'Creative',
    momentLabel: 'Art Corner',
  },
  {
    id: 'activity-3',
    slotPath: './assets/activity-3.jpg',
    imageSrc: '/src/assets/images/activity_story_1797937465608.jpg',
    alt: 'Teacher reading an illustrated picture book aloud to a small circle of toddlers',
    caption: 'Interactive story circle and early language',
    category: 'Classroom',
    momentLabel: 'Story Time',
  },
  {
    id: 'activity-4',
    slotPath: './assets/activity-4.jpg',
    imageSrc: '/src/assets/images/activity_outdoor_1797937470186.jpg',
    alt: 'Children hopping through colorful hoops during supervised morning outdoor play',
    caption: 'Guided outdoor movement and balance games',
    category: 'Outdoor',
    momentLabel: 'Courtyard Play',
  },
  {
    id: 'activity-5',
    slotPath: './assets/activity-5.jpg',
    imageSrc: '/src/assets/images/activity_music_1797937467343.jpg',
    alt: 'Smiling toddlers exploring wooden tambourines and shakers during rhythm circle',
    caption: 'Music, rhythm, and joyful group singing',
    category: 'Creative',
    momentLabel: 'Rhythm Circle',
  },
  {
    id: 'activity-6',
    slotPath: './assets/activity-6.jpg',
    imageSrc: null, // Replace with './assets/activity-6.jpg' to display a sixth real campus photo
    alt: 'Structured daily routine overview from welcome circle to home time',
    caption: 'A calm, predictable morning rhythm',
    category: 'Classroom',
    momentLabel: 'Daily Flow',
  },
];

export const DAILY_RHYTHM = [
  { time: 'Welcome', detail: 'Warm greeting & free sensory corners' },
  { time: 'Circle', detail: 'Songs, calendar talk & movement' },
  { time: 'Explore', detail: 'Theme-led play, art & early numeracy' },
  { time: 'Snack', detail: 'Handwash routine & unhurried tiffin' },
  { time: 'Outdoor', detail: 'Hoop play, balance & fresh air' },
  { time: 'Story', detail: 'Picture books, wrap-up & home time' },
];

export const TRUST_PILLARS = [
  {
    title: 'Age-Appropriate Routines',
    description:
      'Gentle daily rhythm balancing active play, quiet stories, handwash habits, and unhurried snack time.',
  },
  {
    title: 'Safety & Hygiene Focus',
    description:
      'Child-friendly classrooms, clean surfaces, rounded furniture, and supervised entry and pickup every day.',
  },
  {
    title: 'Direct Teacher Interaction',
    description:
      'Warm, approachable educators who know your child’s comfort cues and share honest progress with parents.',
  },
];

export const COMPARISON_ROWS = [
  {
    topic: 'Neighborhood Location',
    ours: 'Right near Sara Sanskruti, Kharabwadi — quick, stress-free morning drop-offs for Chakan families.',
    typical: 'Often located farther along busy highways with longer daily commutes for toddlers.',
  },
  {
    topic: 'Personal Attention',
    ours: 'Every child is welcomed by name and supported at their own settling and learning pace.',
    typical: 'Rigid batch schedules where shy or first-time learners can feel rushed.',
  },
  {
    topic: 'Parent Communication',
    ours: 'Direct conversations with teachers and quick updates via phone or WhatsApp.',
    typical: 'Layered call centers or automated notices with delayed personal replies.',
  },
  {
    topic: 'School Visit Booking',
    ours: 'Instant one-tap WhatsApp scheduling or simple enquiry form — meet us in person first.',
    typical: 'Multi-step web portals and waiting days for a callback to view the campus.',
  },
  {
    topic: 'Learning Environment',
    ours: 'Calm, activity-led classrooms built around curiosity, play, and hygiene habits.',
    typical: 'Worksheet-heavy pressure too early or overcrowded rooms.',
  },
];

export function buildWhatsAppEnquiryUrl(data: {
  parentName: string;
  childInfo: string;
  program: ProgramName;
  phone: string;
  preferredTime: string;
}): string {
  const message = buildEnquiryMessage(data);
  return `https://wa.me/${SCHOOL_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryMessage(data: {
  parentName: string;
  childInfo: string;
  program: ProgramName;
  phone: string;
  preferredTime: string;
}): string {
  return [
    'Hello My Chhota School,',
    'I would like to book a school visit / request admission details for Kharabwadi, Chakan.',
    '',
    `Parent Name: ${data.parentName.trim()}`,
    `Child Name / Age: ${data.childInfo.trim()}`,
    `Program: ${data.program}`,
    `Phone Number: ${data.phone.trim()}`,
    `Preferred Visit Time: ${data.preferredTime}`,
  ].join('\n');
}
