
const express = require('express');
const mongoose = require('mongoose');

const Event = require('../models/Event');
const validateEvent = require('../middleware/validateEvent');
const authenticateToken = require('../middleware/authenticateToken');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Campus event management
 */

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     bearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *   schemas:
 *     Event:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - location
 *         - date
 *         - organizer
 *       properties:
 *         title:
 *           type: string
 *           example: Campus Technology Fair
 *         description:
 *           type: string
 *           example: A technology event for students
 *         location:
 *           type: string
 *           example: Main Campus Hall
 *         date:
 *           type: string
 *           format: date-time
 *           example: '2026-12-15T14:00:00.000Z'
 *         organizer:
 *           type: string
 *           example: Computer Science Department
 */

/**
 * @swagger
 * /api/events:
 *   get:
 *     summary: Retrieve all events
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Events retrieved successfully
 *       500:
 *         description: Server error
 */

// GET: Retrieve all events (Public)
router.get('/', async (req, res, next) => {
    try {
        const events = await Event.find();

        res.status(200).json({
            success: true,
            count: events.length,
            data: events
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @swagger
 * /api/events/{id}:
 *   get:
 *     summary: Retrieve one event by ID
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     responses:
 *       200:
 *         description: Event retrieved successfully
 *       400:
 *         description: Invalid event ID
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */

// GET: Retrieve one event (Public)
router.get('/:id', async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID'
            });
        }

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }

        res.status(200).json({
            success: true,
            data: event
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @swagger
 * /api/events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Event'
 *     responses:
 *       201:
 *         description: Event created successfully
 *       400:
 *         description: Invalid or missing event information
 *       401:
 *         description: Authentication token missing
 *       403:
 *         description: Invalid or expired authentication token
 *       500:
 *         description: Server error
 */

// POST: Create an event (Authenticated users only)
router.post('/', authenticateToken, validateEvent, async (req, res, next) => {
    try {
        const event = await Event.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Event created successfully',
            data: event
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @swagger
 * /api/events/{id}:
 *   put:
 *     summary: Update an existing event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Event'
 *     responses:
 *       200:
 *         description: Event updated successfully
 *       400:
 *         description: Invalid event ID or event information
 *       401:
 *         description: Authentication token missing
 *       403:
 *         description: Invalid or expired authentication token
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */

// PUT: Update an event (Authenticated users only)
router.put('/:id', authenticateToken, validateEvent, async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID'
            });
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event updated successfully',
            data: event
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @swagger
 * /api/events/{id}:
 *   delete:
 *     summary: Delete an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     responses:
 *       200:
 *         description: Event deleted successfully
 *       400:
 *         description: Invalid event ID
 *       401:
 *         description: Authentication token missing
 *       403:
 *         description: Invalid or expired authentication token
 *       404:
 *         description: Event not found
 *       500:
 *         description: Server error
 */

// DELETE: Delete an event (Authenticated users only)
router.delete('/:id', authenticateToken, async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid event ID'
            });
        }

        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Event deleted successfully',
            data: event
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
