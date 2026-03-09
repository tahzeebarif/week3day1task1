const express = require('express');
const router = express.Router();
const { getStats } = require('../controllers/statscontroller');

/**
 * @swagger
 * tags:
 *   name: Stats
 *   description: Task statistics
 */

/**
 * @swagger
 * /api/stats:
 *   get:
 *     summary: Get task statistics
 *     tags: [Stats]
 *     responses:
 *       200:
 *         description: Task statistics
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: "Stats retrieved successfully"
 *               data:
 *                 total: 3
 *                 completed: 1
 *                 pending: 2
 */
router.get('/', getStats);

module.exports = router