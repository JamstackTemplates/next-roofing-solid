import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assemblyLayers, validateAssemblyLayers } from '../content/assembly.ts';
import { business, headline } from '../content/business.ts';
import { roofingFaq } from '../content/faq.ts';
import { projects, validateProjects } from '../content/projects.ts';
import { formatServicePrice, serviceWarranty, services, validateServices } from '../content/services.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields and valid hours', () => {
  for (const key of ['name', 'description', 'introduction', 'email'] as const) {
    assert.ok(business[key].trim(), `business.${key}: required`);
  }
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(headline.trim(), 'Homepage headline is required');
  if (business.phone) assert.match(business.phoneTel, /^\+?\d{5,32}$/);
  if (business.address) assert.match(business.address.country, /^[A-Z]{2}$/);
  if (business.hours.length) assert.doesNotThrow(() => validateHours(business.hours));
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
});

test('roofing services pass validation and reject malformed owner edits with item-specific errors', () => {
  assert.doesNotThrow(() => validateServices(services));
  assert.ok(services.filter(s => s.featured).length === 4, 'services: expected 4 featured systems for home');
  assert.match(formatServicePrice(services[0]), /^\$540–\$680 \/ sq$/);

  assert.throws(
    () => validateServices([...services, { ...services[0] }]),
    /architectural-shingle.*duplicate/,
  );
  assert.throws(
    () =>
      validateServices(
        services.map(s =>
          s.id === 'standing-seam-metal' ? { ...s, pricePerSquareUsd: { min: 1500, max: 1200 } } : s,
        ),
      ),
    /standing-seam-metal.*min <= max/,
  );
  assert.throws(
    () =>
      validateServices(
        services.map(s => (s.id === 'natural-quarry-slate' ? { ...s, id: 'Bad Slug!' } : s)),
      ),
    /URL-safe slug/,
  );
});

test('completed projects pass validation and enforce valid serviceId references', () => {
  assert.doesNotThrow(() => validateProjects(projects, services));
  assert.ok(projects.filter(p => p.featured).length === 3, 'projects: expected 3 featured projects for home');

  assert.throws(
    () =>
      validateProjects(
        projects.map(p =>
          p.id === projects[0].id ? { ...p, serviceId: 'non-existent-system' } : p,
        ),
        services,
      ),
    new RegExp(`${projects[0].id}.*unknown serviceId`),
  );
});

test('roof assembly layers and FAQ content are complete', () => {
  assert.doesNotThrow(() => validateAssemblyLayers(assemblyLayers));
  assert.ok(roofingFaq.length >= 4, 'faq: expected at least 4 roofing questions');
  for (const item of roofingFaq) {
    assert.ok(item.id.trim() && item.question.trim() && item.answer.trim(), `faq[${item.id}]: incomplete`);
  }
});

test('structured data emits RoofingContractor schema and escapes closing script content', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'RoofingContractor');
  assert.equal(schema.name, business.name);
  assert.equal(schema.email, business.email);
  assert.equal(schema.address?.addressLocality, business.address?.city);
  assert.equal(schema.telephone, business.phone || undefined);
  assert.equal(schema.description, business.description);
  const coverage = business.serviceLocations.length ? business.serviceLocations : [business.serviceArea].filter(Boolean);
  assert.deepEqual(schema.areaServed?.map(area => area.name) ?? [], coverage);
  assert.equal(schema.openingHoursSpecification?.length ?? 0, business.hours.filter(day => day.opens).length);

  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('workmanship text combines with the material warranty only where applicable', () => {
  const system = { ...services[0], warranty: 'Material cover', workmanship: true };
  const expected = ['Material cover', business.workmanshipWarranty].filter(Boolean).join(' · ');
  assert.equal(serviceWarranty(system), expected);
  assert.equal(serviceWarranty({ ...system, workmanship: false }), 'Material cover');
});
