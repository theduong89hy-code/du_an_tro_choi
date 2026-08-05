/**
 * MongoDB Schema Definitions for Primary School Learning Platform Analytics Data Lake
 * Used for storing rich student interaction logs, detailed telemetry, and gameplay heatmaps.
 */

const mongoose = require('mongoose');
const { Schema } = mongoose;

// 1. GAMEPLAY TELEMETRY LOG SCHEMA
const GameplayTelemetrySchema = new Schema({
    sessionId: { type: String, required: true, index: true },
    studentId: { type: String, required: true, index: true },
    gameId: { type: String, required: true },
    gradeLevel: { type: String, enum: ['GRADE_1', 'GRADE_2', 'GRADE_3', 'GRADE_4', 'GRADE_5'] },
    subjectId: { type: String, required: true },
    
    // Detailed step-by-step metrics
    questionLogs: [{
        questionId: String,
        selectedAnswer: Schema.Types.Mixed,
        isCorrect: Boolean,
        responseTimeMs: Number,
        attemptsCount: Number,
        timestamp: { type: Date, default: Date.now }
    }],
    
    performanceSummary: {
        totalScore: Number,
        maxStreak: Number,
        accuracyPercentage: Number,
        totalTimeSeconds: Number
    },
    
    deviceInfo: {
        browser: String,
        os: String,
        screenResolution: String
    },

    createdAt: { type: Date, default: Date.now, expires: '90d' } // Auto TTL 90 days
});

// 2. LEARNING BEHAVIOR ANALYTICS SCHEMA
const LearningBehaviorSchema = new Schema({
    studentId: { type: String, required: true, unique: true },
    masteryScoresBySubject: {
        math: { type: Number, default: 0 },
        vietnamese: { type: Number, default: 0 },
        ethics: { type: Number, default: 0 },
        nature_society: { type: Number, default: 0 },
        technology: { type: Number, default: 0 }
    },
    recommendedTopics: [String],
    weakSkillTags: [String],
    strongSkillTags: [String],
    lastUpdated: { type: Date, default: Date.now }
});

module.exports = {
    GameplayTelemetry: mongoose.model('GameplayTelemetry', GameplayTelemetrySchema),
    LearningBehavior: mongoose.model('LearningBehavior', LearningBehaviorSchema)
};
