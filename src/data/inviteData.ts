// Artwork, photos & music are served locally from public/media (fast, no external host)
export const ASSET_BASE = `${import.meta.env.BASE_URL}media`;

export const LOGO_URL = `${import.meta.env.BASE_URL}mk-logo.png`;

export const asset = (path: string) => `${ASSET_BASE}/${path}`;

export const MUSIC_URL = asset('music-mwrleu35.mp3');

export const TARGET_WEDDING_DATE = new Date('2027-02-16T19:00:00+05:30').getTime();

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
  caption?: string;
}

export const PHOTOS: PhotoItem[] = [
  {
    id: '0',
    src: asset('photos/1.jpg'),
    alt: 'Holding each other in a rose tunnel',
    objectPosition: '49% 40%',
    caption: 'Forever begins',
  },
  {
    id: '1',
    src: asset('photos/2.jpg'),
    alt: 'A kiss beside a wall of red roses',
    objectPosition: '22% 40%',
    caption: 'Among the roses',
  },
  {
    id: '2',
    src: asset('photos/3.jpg'),
    alt: 'Standing together on a garden path',
    objectPosition: '57% 45%',
    caption: 'Side by side',
  },
];

export const STORY_PHOTO: PhotoItem = {
  id: 'story',
  src: asset('photos/1.jpg'),
  alt: 'Kajal and Mihir',
  objectPosition: '49% 40%',
};

export interface StoryChapter {
  id: string;
  heading: string;
  text: string;
  moonPhase: 'crescent' | 'gibbous' | 'full';
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'c1',
    heading: 'Two Hearts',
    text: 'Some stories are written in the stars. Ours began with a simple hello, and slowly turned into a friendship we could not imagine life without.',
    moonPhase: 'crescent',
  },
  {
    id: 'c2',
    heading: 'Two Families',
    text: 'With the love and blessings of the Agarwal and Rachh families, Kajal and Mihir chose each other for a lifetime.',
    moonPhase: 'gibbous',
  },
  {
    id: 'c3',
    heading: '16 February, 2027',
    text: 'Seven steps around the sacred fire, and a lifetime together. We would love you to be there.',
    moonPhase: 'full',
  },
];

export type EventIconType = 'rings' | 'mehendi' | 'haldi' | 'sangeet' | 'wedding' | 'reception';

export interface WeddingEvent {
  k: number;
  color: string;
  day: string;
  month: string;
  weekday: string;
  title: string;
  /** Leave '' until confirmed: the card shows "Time to be announced" */
  time: string;
  /** Leave '' until confirmed: the card shows "Venue to be announced" and hides the map button */
  place: string;
  /** Optional dress code; hidden when '' */
  dress: string;
  /** Optional Google Maps link; when '' and a place is set, a search link is generated */
  mapUrl: string;
  artSrc: string;
  artSlot: string;
  artAspect: string;
  icon: EventIconType;
  phaseArcX: number | null;
  phaseSweep: 0 | 1;
}

export const mapSearchUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

export const EVENTS: WeddingEvent[] = [
  {
    k: 0,
    color: '#f5c933',
    day: '15',
    month: 'FEB 2027',
    weekday: 'Monday',
    title: 'Mayra',
    time: '',
    place: '',
    dress: '',
    mapUrl: '',
    artSrc: asset('art/urn-flowers.webp'),
    artSlot: 'fnArt3',
    artAspect: '33 / 120',
    icon: 'haldi',
    phaseArcX: 7.7,
    phaseSweep: 1,
  },
  {
    k: 1,
    color: '#c9a7ff',
    day: '15',
    month: 'FEB 2027',
    weekday: 'Monday',
    title: 'Sangeet',
    time: '',
    place: '',
    dress: '',
    mapUrl: '',
    artSrc: asset('art/fern.webp'),
    artSlot: 'fnArt4',
    artAspect: '80 / 120',
    icon: 'sangeet',
    phaseArcX: 0.22,
    phaseSweep: 1,
  },
  {
    k: 2,
    color: '#f0a9bd',
    day: '16',
    month: 'FEB 2027',
    weekday: 'Tuesday',
    title: 'Carnival',
    time: '',
    place: '',
    dress: '',
    mapUrl: '',
    artSrc: asset('art/red-flowers.webp'),
    artSlot: 'fnArt1',
    artAspect: '88 / 120',
    icon: 'reception',
    phaseArcX: 7.26,
    phaseSweep: 0,
  },
  {
    k: 3,
    color: '#ff8a5c',
    day: '16',
    month: 'FEB 2027',
    weekday: 'Tuesday',
    title: 'Wedding',
    time: '',
    place: '',
    dress: '',
    mapUrl: '',
    artSrc: asset('art/rose-tree-small.webp'),
    artSlot: 'fnArt5',
    artAspect: '85 / 120',
    icon: 'wedding',
    phaseArcX: null,
    phaseSweep: 0,
  },
];

/** RSVP / contact people for the closing panel, e.g. { name: 'Rajeev Agarwal', phone: '+91 98xxx xxxxx' } */
export interface RsvpContact {
  name: string;
  phone: string;
}

export const RSVP_CONTACTS: RsvpContact[] = [];

export interface FireflyConfig {
  left: string;
  top: string;
  t: string;
  dx: string;
  dy: string;
  delay: string;
}

export const BAND_A_FIREFLIES: FireflyConfig[] = [
  { left: '16%', top: '82%', t: '7.1s', dx: '-20px', dy: '-20px', delay: '-2.7s' },
  { left: '64%', top: '78%', t: '5.3s', dx: '26px', dy: '-28px', delay: '-1.4s' },
  { left: '28%', top: '54%', t: '6.4s', dx: '32px', dy: '-14px', delay: '-3.8s' },
  { left: '78%', top: '62%', t: '4.8s', dx: '-24px', dy: '-18px', delay: '-0.9s' },
  { left: '42%', top: '68%', t: '6.8s', dx: '18px', dy: '-34px', delay: '-4.2s' },
  { left: '12%', top: '44%', t: '5.9s', dx: '22px', dy: '12px', delay: '-2.1s' },
  { left: '84%', top: '48%', t: '7.3s', dx: '-30px', dy: '-10px', delay: '-5.1s' },
  { left: '53%', top: '86%', t: '4.6s', dx: '-14px', dy: '-26px', delay: '-1.7s' },
  { left: '34%', top: '75%', t: '6.1s', dx: '28px', dy: '-12px', delay: '-3.0s' },
  { left: '71%', top: '40%', t: '5.5s', dx: '-18px', dy: '14px', delay: '-4.6s' },
  { left: '22%', top: '65%', t: '7.5s', dx: '16px', dy: '-24px', delay: '-0.5s' },
  { left: '58%', top: '52%', t: '4.9s', dx: '-22px', dy: '-16px', delay: '-2.9s' },
  { left: '46%', top: '42%', t: '6.6s', dx: '14px', dy: '18px', delay: '-3.4s' },
  { left: '88%', top: '72%', t: '5.8s', dx: '-28px', dy: '-22px', delay: '-1.1s' },
];

export const BAND_B_FIREFLIES: FireflyConfig[] = [
  { left: '93%', top: '87%', t: '4.2s', dx: '-33px', dy: '0px', delay: '-4.4s' },
  { left: '66%', top: '52%', t: '6.4s', dx: '9px', dy: '-15px', delay: '-1.0s' },
  { left: '43%', top: '57%', t: '6.9s', dx: '40px', dy: '7px', delay: '-3.3s' },
  { left: '45%', top: '50%', t: '4.1s', dx: '-38px', dy: '-22px', delay: '-1.9s' },
  { left: '39%', top: '84%', t: '6.1s', dx: '5px', dy: '-36px', delay: '-0.1s' },
  { left: '34%', top: '43%', t: '6.0s', dx: '40px', dy: '-10px', delay: '-1.1s' },
  { left: '87%', top: '79%', t: '6.9s', dx: '33px', dy: '-4px', delay: '-4.7s' },
  { left: '36%', top: '89%', t: '7.8s', dx: '-27px', dy: '-5px', delay: '-4.3s' },
  { left: '46%', top: '64%', t: '6.0s', dx: '34px', dy: '-20px', delay: '-5.0s' },
  { left: '36%', top: '84%', t: '7.6s', dx: '-3px', dy: '-16px', delay: '-5.5s' },
  { left: '71%', top: '62%', t: '4.9s', dx: '-14px', dy: '-8px', delay: '-1.0s' },
  { left: '88%', top: '50%', t: '7.6s', dx: '-15px', dy: '7px', delay: '-4.2s' },
  { left: '50%', top: '63%', t: '6.6s', dx: '7px', dy: '-31px', delay: '-1.2s' },
  { left: '51%', top: '86%', t: '6.5s', dx: '-34px', dy: '-1px', delay: '-4.4s' },
];
