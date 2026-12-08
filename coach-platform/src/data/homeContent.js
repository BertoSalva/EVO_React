import { BookOpen, FileCheck, Fingerprint, LayoutDashboard, School, Search, ShieldCheck, Stethoscope, Users } from 'lucide-react'

export const features = [
  {
    title: 'Find the right coach',
    text: 'Search by sport, level and location to shortlist coaches who fit your programme.',
    icon: Search,
  },
  {
    title: 'Verified profiles',
    text: 'Credentials and experience are clearly presented so institutions can choose with confidence.',
    icon: ShieldCheck,
  },
  {
    title: 'Healthcare support',
    text: 'Find physiotherapists, biokineticists, doctors and chiropractors, with their qualifications on file, at healthcare providers near you.',
    icon: Stethoscope,
  },
  {
    title: 'Everything in one place',
    text: 'Manage enquiries, scheduling and communication through a single, simple experience.',
    icon: LayoutDashboard,
  },
]

export const roadmap = [
  {
    step: '01',
    title: 'Discover',
    copy: 'Schools and clubs explore coaches and see how EVO makes hiring simpler.',
  },
  {
    step: '02',
    title: 'Register',
    copy: 'Coaches, healthcare practitioners and institutions create a free account.',
  },
  {
    step: '03',
    title: 'Connect',
    copy: 'Match with the right coach, healthcare professional or opportunity and get started.',
  },
]

export const faqs = [
  {
    q: 'Who is EVO for?',
    a: 'Schools, universities, clubs and sports organisations looking for quality coaches and healthcare support, as well as coaches and healthcare practitioners who want visibility and structured opportunities.',
  },
  {
    q: 'How do I get started?',
    a: 'Create a free account as a coach or as an institution. Coaches complete their profile, upload their documents and add references, then submit for screening.',
  },
  {
    q: 'Which sports does EVO cover?',
    a: 'Rugby, football, netball, cricket, hockey, athletics and more, with additional sports added over time.',
  },
  {
    q: 'How does verification work?',
    a: 'Before a coach is listed, our team checks their ID, coaching qualification, first aid certificate and police clearance, and collects references from people who have worked with them. Only approved coaches appear in search.',
  },
  {
    q: 'Do institutions still need to screen coaches themselves?',
    a: 'Yes. EVO mainly facilitates recruitment. We check coaches\' documents and references, but this does not replace your own screening. Your institution remains responsible for its own due diligence, background checks, interviews and safeguarding before appointing a coach.',
  },
  {
    q: 'How are young athletes protected?',
    a: 'Safeguarding is built into how EVO works: sessions for under-18s need a parent or guardian\'s approval, and young athletes\' details are kept private by default.',
  },
]

export const roles = [
  {
    id: 'institution',
    label: 'Institutions',
    icon: School,
    title: 'Hire coaches with confidence.',
    points: [
      'Compare coaches by sport, city and experience',
      'See verification levels before you reach out',
      'Shortlist favourites and enquire in one step',
    ],
    cta: 'Register institution',
    role: 'institution',
  },
  {
    id: 'coach',
    label: 'Coaches',
    icon: BookOpen,
    title: 'Be found by the people hiring.',
    points: [
      'Build a profile that shows your experience and approach',
      'Share your availability and where you coach',
      'Earn verification badges that build trust',
    ],
    cta: 'Join as a coach',
    role: 'coach',
  },
  {
    id: 'medical',
    label: 'Healthcare',
    icon: Stethoscope,
    title: 'Put your practice in front of sport.',
    points: [
      'Register your healthcare provider and link your practitioners',
      'Upload proof of qualification so you appear in the public directory',
      'Be found by schools, clubs, coaches and athletes',
    ],
    cta: 'Register your healthcare team',
    role: 'medical',
  },
  {
    id: 'family',
    label: 'Athletes & parents',
    icon: Users,
    title: 'Find the right coach to grow with.',
    points: [
      'Search verified coaches near you',
      'Save coaches to a shortlist and compare later',
      'Parents stay in the loop for young athletes',
    ],
    cta: 'Browse coaches',
    href: '#coaches',
  },
]

export const verificationLevels = [
  {
    icon: Fingerprint,
    step: 'Level 1',
    title: 'Identity checked',
    copy: 'Coaches confirm who they are before they can be contacted or booked.',
  },
  {
    icon: FileCheck,
    step: 'Level 2',
    title: 'Credentials reviewed',
    copy: 'Coaching licences and qualifications are reviewed and shown on the profile.',
  },
  {
    icon: Users,
    step: 'Level 3',
    title: 'References checked',
    copy: 'Coaches name people who can vouch for them, and we collect and review those references.',
  },
]

export const safeguards = [
  { title: 'Guardian approval', text: 'Sessions for under-18s wait for a parent or guardian to approve.' },
  { title: 'Private by default', text: 'Young athletes\' details are limited and never listed publicly.' },
  { title: 'Easy to report', text: 'Anything that feels wrong can be flagged for our team to review.' },
]

export const previewDays = [
  { day: 'Mon', on: true },
  { day: 'Tue', on: false },
  { day: 'Wed', on: true },
  { day: 'Thu', on: true },
  { day: 'Fri', on: false },
  { day: 'Sat', on: true },
  { day: 'Sun', on: false },
]
