import request from 'supertest';
import prisma from '../prisma';
import { app } from '../app';

describe('POST /candidates', () => {
  beforeEach(async () => {
    await prisma.candidate.deleteMany();
  });

  afterAll(async () => {
    await prisma.candidate.deleteMany();
    await prisma.$disconnect();
  });

  it('creates a candidate from valid form data', async () => {
    const response = await request(app)
      .post('/candidates')
      .field('firstName', 'Ada')
      .field('lastName', 'Lovelace')
      .field('email', 'ada@example.com');

    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual(
      expect.objectContaining({
        candidate: expect.objectContaining({
          firstName: 'Ada',
          lastName: 'Lovelace',
          email: 'ada@example.com',
        }),
      }),
    );
  });

  it('rejects missing required fields', async () => {
    const response = await request(app)
      .post('/candidates')
      .field('firstName', 'Ada')
      .field('email', 'ada@example.com');

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'VALIDATION_ERROR',
        }),
      }),
    );
  });

  it('rejects invalid email addresses', async () => {
    const response = await request(app)
      .post('/candidates')
      .field('firstName', 'Ada')
      .field('lastName', 'Lovelace')
      .field('email', 'not-an-email');

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'VALIDATION_ERROR',
        }),
      }),
    );
  });

  it('rejects duplicate candidate emails', async () => {
    await request(app)
      .post('/candidates')
      .field('firstName', 'Ada')
      .field('lastName', 'Lovelace')
      .field('email', 'duplicate@example.com');

    const response = await request(app)
      .post('/candidates')
      .field('firstName', 'Grace')
      .field('lastName', 'Hopper')
      .field('email', 'duplicate@example.com');

    expect(response.statusCode).toBe(409);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'CANDIDATE_EMAIL_CONFLICT',
        }),
      }),
    );
  });

  it('rejects unsupported CV formats', async () => {
    const response = await request(app)
      .post('/candidates')
      .field('firstName', 'Ada')
      .field('lastName', 'Lovelace')
      .field('email', 'ada-cv@example.com')
      .attach('cv', Buffer.from('plain text content'), {
        filename: 'resume.txt',
        contentType: 'text/plain',
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'INVALID_CV_FILE',
        }),
      }),
    );
  });

  it('allows the frontend origin through CORS on candidate requests', async () => {
    const response = await request(app)
      .post('/candidates')
      .set('Origin', 'http://localhost:3000')
      .field('firstName', 'Ada')
      .field('lastName', 'Lovelace')
      .field('email', 'cors@example.com');

    expect(response.statusCode).toBe(201);
    expect(response.headers['access-control-allow-origin']).toBe(
      'http://localhost:3000',
    );
  });

  it('responds to candidate preflight requests from the frontend origin', async () => {
    const response = await request(app)
      .options('/candidates')
      .set('Origin', 'http://localhost:3000')
      .set('Access-Control-Request-Method', 'POST');

    expect(response.statusCode).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe(
      'http://localhost:3000',
    );
    expect(response.headers['access-control-allow-methods']).toContain('POST');
  });

  it('lists candidates ordered by most recently updated first', async () => {
    const firstCandidate = await prisma.candidate.create({
      data: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada-list@example.com',
      },
    });

    const secondCandidate = await prisma.candidate.create({
      data: {
        firstName: 'Grace',
        lastName: 'Hopper',
        email: 'grace-list@example.com',
      },
    });

    const response = await request(app).get('/candidates');

    expect(response.statusCode).toBe(200);
    expect(response.body.candidates).toEqual([
      expect.objectContaining({
        id: secondCandidate.id,
        firstName: 'Grace',
        lastName: 'Hopper',
        email: 'grace-list@example.com',
      }),
      expect.objectContaining({
        id: firstCandidate.id,
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada-list@example.com',
      }),
    ]);
  });

  it('returns candidate detail by identifier', async () => {
    const candidate = await prisma.candidate.create({
      data: {
        firstName: 'Katherine',
        lastName: 'Johnson',
        email: 'katherine@example.com',
        phone: '123456789',
        address: 'NASA Road',
      },
    });

    const response = await request(app).get(`/candidates/${candidate.id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      candidate: expect.objectContaining({
        id: candidate.id,
        firstName: 'Katherine',
        lastName: 'Johnson',
        email: 'katherine@example.com',
        phone: '123456789',
        address: 'NASA Road',
      }),
    });
  });

  it('returns a controlled not found error for an unknown candidate', async () => {
    const response = await request(app).get('/candidates/999999');

    expect(response.statusCode).toBe(404);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'CANDIDATE_NOT_FOUND',
        }),
      }),
    );
  });

  it('updates a candidate with valid data', async () => {
    const candidate = await prisma.candidate.create({
      data: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada-update@example.com',
      },
    });

    const response = await request(app).patch(`/candidates/${candidate.id}`).send({
      firstName: 'Augusta Ada',
      lastName: 'King',
      email: 'ada-update@example.com',
      phone: '555-1234',
      address: 'London',
      education: 'Mathematics',
      experience: 'Analytical Engine notes',
    });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      candidate: expect.objectContaining({
        id: candidate.id,
        firstName: 'Augusta Ada',
        lastName: 'King',
        email: 'ada-update@example.com',
        phone: '555-1234',
        address: 'London',
        education: 'Mathematics',
        experience: 'Analytical Engine notes',
      }),
    });
  });

  it('rejects invalid candidate updates', async () => {
    const candidate = await prisma.candidate.create({
      data: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada-invalid-update@example.com',
      },
    });

    const response = await request(app).patch(`/candidates/${candidate.id}`).send({
      firstName: '',
      lastName: '',
      email: 'invalid-email',
    });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'VALIDATION_ERROR',
        }),
      }),
    );
  });

  it('rejects duplicate emails during candidate updates', async () => {
    const firstCandidate = await prisma.candidate.create({
      data: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        email: 'ada-duplicate-update@example.com',
      },
    });

    const secondCandidate = await prisma.candidate.create({
      data: {
        firstName: 'Grace',
        lastName: 'Hopper',
        email: 'grace-duplicate-update@example.com',
      },
    });

    const response = await request(app).patch(`/candidates/${secondCandidate.id}`).send({
      firstName: 'Grace',
      lastName: 'Hopper',
      email: firstCandidate.email,
    });

    expect(response.statusCode).toBe(409);
    expect(response.body).toEqual(
      expect.objectContaining({
        error: expect.objectContaining({
          code: 'CANDIDATE_EMAIL_CONFLICT',
        }),
      }),
    );
  });
});
