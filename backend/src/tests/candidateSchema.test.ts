import fs from 'fs';
import path from 'path';

describe('Candidate Prisma schema', () => {
  const schemaPath = path.resolve(__dirname, '../../prisma/schema.prisma');

  it('defines the MVP candidate fields and constraints', () => {
    const schema = fs.readFileSync(schemaPath, 'utf8');

    expect(schema).toContain('model Candidate {');
    expect(schema).toMatch(/firstName\s+String/);
    expect(schema).toMatch(/lastName\s+String/);
    expect(schema).toMatch(/email\s+String\s+@unique/);
    expect(schema).toMatch(/phone\s+String\?/);
    expect(schema).toMatch(/address\s+String\?/);
    expect(schema).toMatch(/education\s+String\?/);
    expect(schema).toMatch(/experience\s+String\?/);
  });

  it('stores optional CV metadata on the candidate record', () => {
    const schema = fs.readFileSync(schemaPath, 'utf8');

    expect(schema).toMatch(/cvFileName\s+String\?/);
    expect(schema).toMatch(/cvMimeType\s+String\?/);
    expect(schema).toMatch(/cvStoragePath\s+String\?/);
  });
});
