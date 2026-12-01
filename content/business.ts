import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Roofs built to outlast the storm.";
export const introduction: string = "Standing-seam metal, Grade S1 quarry slate, architectural composite shingles, and heat-welded flat membranes — fabricated with shop-bent copper and zinc flashing for Pacific Northwest winters.";
export const publicEmail: string = "estimates@ridgewayslate.example";
export const publicPhone: string = "(503) 555-0194";
export const serviceArea: string = "Portland & Willamette Valley";
export const serviceLocations: string = "Portland Metro\nLake Oswego\nBeaverton\nTigard\nMilwaukie\nOregon City\nVancouver, WA";
export const yardAddress: string = "418 NW 11th Ave\nPearl District\nPortland\nOR\n97209\nUS";
export const openingSchedule: string = "Mo-Fr 07:00–17:30; Sa 08:00–13:00";
export const licence: string = "Oregon CCB #214890 · Licensed, Bonded & Insured";
export const establishedYear: string = "1998";
export const workmanshipWarranty: string = "10-year workmanship warranty";

const [street, district, city, region, postalCode, country] = yardAddress.split('\n');
const address = street ? { street, district, city, region, postalCode, country } : null;
const addressLocality = [city, region].filter(Boolean).join(', ');
const formattedAddress = [street, district, [addressLocality, postalCode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
const countryName = address ? new Intl.DisplayNames('en', { type: 'region' }).of(address.country) : '';
const foundingYear = /^[12]\d{3}$/.test(establishedYear) ? Number(establishedYear) : undefined;

export const business = {
  name: config.name,
  description: config.description,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  phoneTel: publicPhone.replace(/[^\d+]/g, ''),
  licence,
  licenceShort: licence.split(' · ', 1)[0],
  establishedYear: foundingYear,
  workmanshipWarranty,
  warrantyYears: workmanshipWarranty.match(/^(\d+)[ -]years?\b/i)?.[1],
  address,
  addressLocality,
  formattedAddress,
  mapAddress: [formattedAddress, countryName].filter(Boolean).join(', '),
  serviceArea,
  serviceLocations: [...new Set(serviceLocations.split('\n').map(area => area.trim()).filter(Boolean))],
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    title: 'Request a roof inspection',
    introduction:
      'Send an enquiry for a roof inspection, replacement estimate, or storm-damage assessment. Inspection times and written quotes are confirmed only when our office replies.',
    usefulToInclude: [
      'The neighborhood or street address of the property',
      'Approximate roof age and current material (shingle, metal, slate, or flat)',
      'Whether you need a targeted leak repair or a full roof replacement',
      'Preferred weekdays or morning/afternoon windows for a callback',
    ],
  },
};
