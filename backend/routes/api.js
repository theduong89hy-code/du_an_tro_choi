/**
 * API Routes definitions for Primary School Interactive Platform
 */

const express = require('express');
const router = express.Router();

const { verifyToken, requireRole } = require('../middleware/authMiddleware');
const curriculumController = require('../controllers/curriculumController');
const gameEngineController = require('../controllers/gameEngineController');
const analyticsController = require('../controllers/analyticsController');

// 1. CURRICULUM ROUTES
router.get('/curriculum/grades', curriculumController.getGrades);
router.get('/curriculum/subjects', curriculumController.getSubjects);
router.get('/curriculum/lessons', curriculumController.getLessons);

// 2. GAME ENGINE ROUTES
router.get('/game/questions', gameEngineController.getGameQuestions);
router.post('/game/submit', verifyToken, gameEngineController.submitGameResult);

// 3. LEADERBOARD & DASHBOARD ROUTES
router.get('/analytics/leaderboard', analyticsController.getLeaderboard);
router.get('/analytics/teacher-dashboard', verifyToken, requireRole('TEACHER', 'ADMIN'), analyticsController.getTeacherDashboard);

module.exports = router;
