const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');

jest.mock('../models/User');

describe('Authentication API Tests', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /api/auth/register', () => {
        test('should register a user successfully', async () => {
            User.findOne.mockResolvedValue(null);

            User.create.mockResolvedValue({
                _id: '123456789012',
                username: 'testuser',
                email: 'test@example.com',
                role: 'user'
            });

            const response = await request(app)
                .post('/api/auth/register')
                .send({
                    username: 'testuser',
                    email: 'test@example.com',
                    password: 'password123'
                });

            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
        });

        test('should reject registration with missing information', async () => {
            const response = await request(app)
                .post('/api/auth/register')
                .send({
                    username: 'testuser'
                });

            expect(response.status).toBe(400);
        });
    });

    describe('POST /api/auth/login', () => {
        test('should reject login with missing information', async () => {
            const response = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'test@example.com'
                });

            expect(response.status).toBe(400);
        });

        test('should reject login with an incorrect password', async () => {
            User.findOne.mockResolvedValue({
                comparePassword: jest.fn().mockResolvedValue(false)
            });

            const response = await request(app)
                .post('/api/auth/login')
                .send({
                    email: 'test@example.com',
                    password: 'wrongpassword'
                });

            expect(response.status).toBe(401);
        });
    });
});