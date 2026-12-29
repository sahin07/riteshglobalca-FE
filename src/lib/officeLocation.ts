export const OFFICE_LOCATION = {
  name: 'Ritesh Arora & Associates',
  addressLines: [
    '4th Floor, SCO 91, Gumtala Sub Urban',
    'B - Block, Ranjit Avenue',
    'Amritsar, Punjab 143001',
    'India',
  ],
  streetAddress: '4th Floor, SCO 91, Gumtala Sub Urban, B - Block, Ranjit Avenue',
  addressLocality: 'Amritsar',
  addressRegion: 'Punjab',
  postalCode: '143001',
  addressCountry: 'IN',
  addressText:
    'Ritesh Arora & Associates\n4th Floor, SCO 91, Gumtala Sub Urban\nB - Block, Ranjit Avenue\nAmritsar, Punjab 143001\nIndia',
  phone: '+91 98884 66739',
  phoneTel: '+919888466739',
  mapsUrl: 'https://maps.app.goo.gl/uUX5VDp3KAb1qvVC6',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3410.622!2d74.8577343!3d31.6572421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39196347e524ff85%3A0x287155e3a7eeadad!2sRitesh%20Arora%20And%20Associates!5e0!3m2!1sen!2sin!4v1724438400000!5m2!1sen!2sin',
  cityLabel: 'Amritsar, Punjab',
  officeHours: 'Mon - Sat: 9:00 AM - 6:00 PM\nSunday: Closed',
  geo: { latitude: 31.6572421, longitude: 74.8577343 },
  social: {
    facebook: 'https://www.facebook.com/@RiteshAroraAssociates/',
    instagram: 'https://www.instagram.com/ritesharoraassociates',
    twitter: 'https://x.com/riteshglobalca',
    youtube: 'https://youtube.com/@gstupskilling',
    threads: 'https://www.threads.com/@ritesharoraassociates',
    linkedin: 'https://www.linkedin.com/company/ritesh-arora-associates',
    founderLinkedin: 'https://www.linkedin.com/in/caritesharora',
  },
}

export function telHref(phone?: string | null) {
  const raw = (phone || OFFICE_LOCATION.phoneTel).replace(/[^\d+]/g, '')
  return `tel:${raw.startsWith('+') ? raw : `+${raw}`}`
}
