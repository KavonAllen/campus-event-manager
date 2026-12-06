
const request = require('supertest');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'test-secret';

const app = require('../app');
const Event = require('../models/Event');

jest.mock('../models/Event');

describe('Event API Tests', () => {
    const validToken = jwt.sign(
        { id: '123456789012', role: 'user' },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /api/events', () => {
        test('should retrieve all events successfully', async () => {
            Event.find.mockResolvedValue([
                {
                    _id: '123456789012',
                    title: 'Campus Meeting',
                    description: 'Student organization meeting',
                    location: 'Main Hall',
                    date: new Date('2026-12-15'),
                    organizer: 'Student Council'
                }
            ]);

            const response = await request(app)
                .get('/api/events');

            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
        });
    });

    describe('GET /api/events/:id', () => {
        test('should reject an invalid event ID', async () => {
            const response = await request(app)
                .get('/api/events/invalid-id');

            expect(response.status).toBe(400);
        });

        test('should return 404 when an event does not exist', async () => {
            Event.findById.mockResolvedValue(null);

            const response = await request(app)
                .get('/api/events/507f1f77bcf86cd799439011');

            expect(response.status).toBe(404);
        });
    });

    describe('Protected Event Routes', () => {
        test('should reject event creation without an authentication token', async () => {
            const response = await request(app)
                .post('/api/events')
                .send({
                    title: 'Campus Meeting',
                    description: 'Student organization meeting',
                    location: 'Main Hall',
                    date: '2026-12-15',
                    organizer: 'Student Council'
                });

            expect(response.status).toBe(401);
            expect(response.body.success).toBe(false);
        });

        test('should reject event creation with an invalid authentication token', async () => {
            const response = await request(app)
                .post('/api/events')
                .set('Authorization', 'Bearer invalid-token')
                .send({
                    title: 'Campus Meeting',
                    description: 'Student organization meeting',
                    location: 'Main Hall',
                    date: '2026-12-15',
                    organizer: 'Student Council'
                });

            expect(response.status).toBe(403);
            expect(response.body.success).toBe(false);
        });

        test('should reject event creation with an invalid field type', async () => {
            const response = await request(app)
                .post('/api/events')
                .set('Authorization', `Bearer ${validToken}`)
                .send({
                    title: 12345,
                    description: 'Student organization meeting',
                    location: 'Main Hall',
                    date: '2026-12-15',
                    organizer: 'Student Council'
                });

            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
            expect(response.body.missingFields).toContain('title');
        });
    });

    describe('Unknown API Routes', () => {
        test('should return 404 for an unknown route', async () => {
            const response = await request(app)
                .get('/api/unknown');

            expect(response.status).toBe(404);
            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('Route not found');
        });
    });
});
