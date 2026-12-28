const base = import.meta.env.BASE_URL;

export const img = (path) => `${base}images/${path}`;

export const SITE = {
  name: 'H.P. Bright Academy',
  shortName: 'H.P. Bright Academy',
  tagline: 'Where curiosity meets brilliance',
  session: '2027–28',
  phone: '+91 84003 08200',
  phoneHref: 'tel:+918400308200',
  email: 'info@hpbrightacademy.in',
  addressLine1: 'Chamao Shivpur Tarna, Ganeshpur',
  addressLine2: 'Varanasi, Uttar Pradesh 221105',
  hours: 'Mon – Sat · 8:00 AM – 3:00 PM',
  facebook: 'https://www.facebook.com/hpbrightacademy/',
  mapsLink: 'https://maps.google.com/?q=Chamao+Shivpur+Tarna+Ganeshpur+Varanasi+Uttar+Pradesh+221105',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.238659194116!2d82.92486!3d25.363316700000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2d5e68795ded%3A0x8ede4d0113bbdc36!2sH%20P%20BRIGHT%20ACADEMY%20PASCHIMPUR%20SHIVPUR%20VARANASI!5e0!3m2!1sen!2sin!4v1751262397479!5m2!1sen!2sin',
  web3formsKey: 'd6e8c130-b17f-4cd0-ba6c-30e47b1b81c9',
};

export const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/academics', label: 'Academics' },
  { path: '/admissions', label: 'Admissions' },
  { path: '/gallery', label: 'Campus Life' },
  { path: '/contact', label: 'Contact' },
];

export const STATS = [
  { value: 500, suffix: '+', label: 'Happy Students' },
  { value: 15, suffix: '+', label: 'Expert Faculty' },
  { value: 10, suffix: '', label: 'Grade Levels' },
  { value: 98, suffix: '%', label: 'Family Satisfaction' },
];

export const PROGRAMS = [
  {
    key: 'preschool',
    title: 'Preschool',
    grades: 'Early Years · Ages 3–5',
    description:
      'A magical environment where learning feels like play — building emotional, social, and physical foundations through discovery.',
    cutout: img('cutouts/preschool.webp'),
    cutoutWidth: 1600,
    cutoutHeight: 666,
    accent: 'gold',
  },
  {
    key: 'primary',
    title: 'Primary School',
    grades: 'Classes 1 – 5',
    description:
      'Strong roots in mathematics, language, and science through interactive, real-world problem solving that builds confidence.',
    cutout: img('cutouts/primary.webp'),
    cutoutWidth: 1600,
    cutoutHeight: 740,
    accent: 'brand',
  },
  {
    key: 'middle',
    title: 'Middle School',
    grades: 'Classes 6 – 8',
    description:
      'Independence, critical thinking, coding, and laboratory sciences that prepare students for the world ahead.',
    cutout: img('cutouts/middle.webp'),
    cutoutWidth: 1600,
    cutoutHeight: 573,
    accent: 'berry',
  },
];

export const FACILITIES = [
  {
    icon: 'laptop',
    title: 'Smart Classrooms',
    description: 'Technology-supported teaching spaces that make concepts visual and interactive.',
  },
  {
    icon: 'book',
    title: 'Reading Spaces',
    description: 'Quiet corners where children build reading habits, curiosity, and concentration.',
  },
  {
    icon: 'flask',
    title: 'Discovery Labs',
    description: 'Science and activity-based learning with practical demonstration and exploration.',
  },
  {
    icon: 'music',
    title: 'Creative Studios',
    description: 'Art, music, and performance are part of school identity, not afterthoughts.',
  },
  {
    icon: 'bus',
    title: 'Safe Transport',
    description: 'Organized transport systems built around commute planning and parent convenience.',
  },
  {
    icon: 'shield',
    title: 'Campus Safety',
    description: 'CCTV-supported supervision and campus discipline treated as core infrastructure.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mrs. Priya Sharma',
    role: 'Parent of Aarav, Class 5',
    content:
      'The school gives our son attention that is difficult to find elsewhere. His confidence has improved because the teachers are involved, observant, and consistent.',
  },
  {
    name: 'Mr. Rajesh Kumar',
    role: 'Parent of Ananya, Class 7',
    content:
      'What stands out is the balance. The academics are serious, but the school environment still feels warm and respectful. That combination matters to families.',
  },
  {
    name: 'Aditya Verma',
    role: 'Student, Class 8',
    content:
      'The teachers explain things clearly and encourage us to participate. I feel prepared for higher classes and more confident when speaking in front of others.',
  },
];

export const LEADERSHIP = [
  {
    name: 'Mr. Shambhu Narayan',
    role: 'Chairman',
    image: img('AboutUs/chairman.jpg'),
    message:
      'Our dream has always been a school where every child in our community receives an education that is both rooted in values and ready for the future.',
  },
  {
    name: 'Mrs. Pooja Verma',
    role: 'Principal & Lead Educator',
    image: img('AboutUs/principal.png'),
    message:
      'We blend foundational academics with a deeply tactile, playful approach — because joyful learners are successful learners.',
  },
  {
    name: 'Mr. Ravi Prakash Singh',
    role: 'Co-Founder & Head of Academics',
    image: img('AboutUs/coordinator.png'),
    message:
      'Every curriculum decision we make begins with one question: will this help a child think for themselves?',
  },
];

export const GALLERY_ITEMS = [
  { src: img('Campus/3.jpg'), alt: 'Morning assembly on the school ground', category: 'Campus' },
  { src: img('Activities/8.jpg'), alt: 'Students with their handmade Christmas crafts', category: 'Activities' },
  { src: img('Activities/3.jpg'), alt: 'Children in pink dancing with pom-poms', category: 'Activities' },
  { src: img('Achievements/3.jpg'), alt: 'Students and teachers with their certificates', category: 'Achievements' },
  { src: img('Activities/10.jpg'), alt: 'Students showing their drawings', category: 'Activities' },
  { src: img('Events/3.jpg'), alt: 'Christmas celebration in red', category: 'Events' },
  { src: img('Campus/4.jpg'), alt: 'Students seated in rows on the school ground', category: 'Campus' },
  { src: img('Events/4.jpg'), alt: 'A group formation on stage', category: 'Events' },
  { src: img('Activities/4.jpg'), alt: 'Students performing a folk dance', category: 'Activities' },
  { src: img('Activities/9.jpg'), alt: 'Students holding handmade clay models', category: 'Activities' },
  { src: img('Events/5.jpg'), alt: 'Cutting a cake together in the classroom', category: 'Events' },
  { src: img('Activities/2.jpg'), alt: 'Little ones dressed in red for their performance', category: 'Activities' },
  { src: img('Achievements/2.jpg'), alt: 'Children in yellow and gold costumes', category: 'Achievements' },
  { src: img('Campus/1.jpg'), alt: 'Students in orange building a human pyramid', category: 'Activities' },
  { src: img('Activities/5.jpg'), alt: 'Senior students after their stage performance', category: 'Activities' },
  { src: img('Events/2.jpg'), alt: 'Students in white on stage', category: 'Events' },
  { src: img('Achievements/1.jpg'), alt: 'A framed memento presented on stage', category: 'Achievements' },
  { src: img('Events/1.jpg'), alt: 'A guest welcomed with a garland and bouquet', category: 'Events' },
  { src: img('Activities/7.jpg'), alt: 'A bouquet and garland welcome on stage', category: 'Activities' },
  { src: img('Activities/6.jpg'), alt: 'Speaking at the school function', category: 'Activities' },
  { src: img('Activities/1.jpg'), alt: 'Guests seated at the school function', category: 'Activities' },
  { src: img('Campus/2.jpg'), alt: 'The school office', category: 'Campus' },
];

export const FAQS = [
  {
    question: 'Which classes are admissions open for?',
    answer:
      `Admissions for the ${SITE.session} session are open from Preschool (ages 3+) through Class 8. Seats in each class are limited to keep groups small and attention personal.`,
  },
  {
    question: 'What documents are needed to apply?',
    answer:
      "You'll need the child's birth certificate, two passport-size photographs, the previous school's report card (Class 1 and above), and a parent's ID proof. Our admissions team will guide you through everything during your visit.",
  },
  {
    question: 'Is there an entrance test?',
    answer:
      'There is no formal entrance exam. For Classes 1–8 we hold a friendly interaction to understand where your child is in their learning journey, so we can support them from day one.',
  },
  {
    question: 'Does the school provide transport?',
    answer:
      'Yes — we run organized, supervised transport across nearby areas of Varanasi. Routes and timings are shared during admission, and you can discuss your locality with our team.',
  },
  {
    question: 'How can I schedule a campus visit?',
    answer:
      `Call us at ${SITE.phone}, email ${SITE.email}, or simply submit the inquiry form — we'll get back within 24 hours to arrange a tour at a time that suits your family.`,
  },
];
