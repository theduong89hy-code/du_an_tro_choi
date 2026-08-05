/**
 * Analytics Controller - Báo cáo kết quả học tập & Bảng xếp hạng
 */

const getLeaderboard = (req, res) => {
    const leaderboardData = [
        { rank: 1, studentId: 'u1', fullName: 'Lê Bảo Nam', grade: 'Lớp 5B', totalXp: 1250, streak: 14, avatar: '🦁' },
        { rank: 2, studentId: 'u2', fullName: 'Trần Minh Anh', grade: 'Lớp 3A', totalXp: 980, streak: 8, avatar: '🐰' },
        { rank: 3, studentId: 'u3', fullName: 'Phạm Quỳnh Chi', grade: 'Lớp 4C', totalXp: 890, streak: 11, avatar: '🦊' },
        { rank: 4, studentId: 'u4', fullName: 'Nguyễn Đăng Khoa', grade: 'Lớp 2A', totalXp: 760, streak: 5, avatar: '🐼' },
        { rank: 5, studentId: 'u5', fullName: 'Vũ Hoàng Yến', grade: 'Lớp 1D', totalXp: 620, streak: 4, avatar: '🐱' }
    ];

    res.json({
        success: true,
        data: leaderboardData
    });
};

const getTeacherDashboard = (req, res) => {
    res.json({
        success: true,
        classInfo: {
            className: 'Lớp 3A1',
            schoolYear: '2025-2026',
            totalStudents: 32,
            activeToday: 28,
            avgCompletionRate: '87.5%'
        },
        subjectPerformance: [
            { subject: 'Toán Học', avgScore: 84.5, mastery: 'Rất Tốt' },
            { subject: 'Tiếng Việt', avgScore: 88.0, mastery: 'Xuất Sắc' },
            { subject: 'Đạo Đức', avgScore: 92.0, mastery: 'Xuất Sắc' },
            { subject: 'Tự Nhiên & Xã Hội', avgScore: 79.5, mastery: 'Khá' },
            { subject: 'Công Nghệ', avgScore: 81.0, mastery: 'Tốt' }
        ]
    });
};

module.exports = { getLeaderboard, getTeacherDashboard };
