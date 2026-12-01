import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';

/** RoofingContractor schema derived from typed business content. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address, serviceArea, serviceLocations } = business;
  const served = serviceLocations.length ? serviceLocations : serviceArea ? [serviceArea] : [];
  const openingHoursSpecification = business.hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    name: business.name,
    description: business.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(address ? { address: {
      '@type': 'PostalAddress',
      streetAddress: [address.street, address.district].filter(Boolean).join(', '),
      addressLocality: address.city,
      ...(address.region ? { addressRegion: address.region } : {}),
      ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      addressCountry: address.country,
    } } : {}),
    ...(served.length ? { areaServed: served.map(name => ({ '@type': 'AdministrativeArea', name })) } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
