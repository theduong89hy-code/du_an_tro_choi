/**
 * Curriculum Controller - Quản lý Cây thư mục Bài học bám sát SGK Kết nối tri thức
 */

const CURRICULUM_DATA = {
    grades: [
        { id: 'GRADE_1', label: 'Lớp 1', title: 'Khối Lớp 1 - Kết Nối Tri Thức' },
        { id: 'GRADE_2', label: 'Lớp 2', title: 'Khối Lớp 2 - Kết Nối Tri Thức' },
        { id: 'GRADE_3', label: 'Lớp 3', title: 'Khối Lớp 3 - Kết Nối Tri Thức' },
        { id: 'GRADE_4', label: 'Lớp 4', title: 'Khối Lớp 4 - Kết Nối Tri Thức' },
        { id: 'GRADE_5', label: 'Lớp 5', title: 'Khối Lớp 5 - Kết Nối Tri Thức' }
    ],
    subjects: [
        {
            id: 'math',
            name: 'Toán Học',
            icon: '🧮',
            color: 'from-blue-500 to-indigo-600',
            bgColor: '#EEF2FF',
            badgeColor: '#4F46E5',
            description: 'Số tự nhiên, phép tính (+ - × ÷), phân số, hình học & toán đố vui'
        },
        {
            id: 'vietnamese',
            name: 'Tiếng Việt',
            icon: '📖',
            color: 'from-rose-500 to-pink-600',
            bgColor: '#FFF1F2',
            badgeColor: '#E11D48',
            description: 'Luyện từ và câu, chính tả, đọc hiểu, sắp xếp câu và từ đồng nghĩa'
        },
        {
            id: 'ethics',
            name: 'Đạo Đức',
            icon: '❤️',
            color: 'from-emerald-500 to-teal-600',
            bgColor: '#ECFDF5',
            badgeColor: '#059669',
            description: 'Ứng xử văn minh, phân loại hành vi đúng/sai, lòng biết ơn & kĩ năng sống'
        },
        {
            id: 'nature_society',
            name: 'Tự Nhiên & Xã Hội',
            icon: '🌿',
            color: 'from-amber-500 to-orange-600',
            bgColor: '#FFFBEB',
            badgeColor: '#D97706',
            description: 'Khám phá thế giới động thực vật, địa lý, lịch sử & cơ thể người'
        },
        {
            id: 'technology',
            name: 'Công Nghệ & Tin Học',
            icon: '💻',
            color: 'from-sky-500 to-cyan-600',
            bgColor: '#F0F9FF',
            badgeColor: '#0284C7',
            description: 'Dụng cụ học tập, thiết bị gia đình, quy tắc an toàn điện & tin học'
        }
    ]
};

// GET /api/curriculum/subjects
const getSubjects = (req, res) => {
    res.json({
        success: true,
        data: CURRICULUM_DATA.subjects
    });
};

// GET /api/curriculum/grades
const getGrades = (req, res) => {
    res.json({
        success: true,
        data: CURRICULUM_DATA.grades
    });
};

// GET /api/curriculum/lessons?grade=GRADE_3&subject=math
const getLessons = (req, res) => {
    const { grade = 'GRADE_3', subject = 'math' } = req.query;
    
    // Generates realistic lessons list based on grade & subject
    const lessonList = [
        {
            id: `${grade}_${subject}_l1`,
            lessonNumber: 1,
            title: `Bài 1: Ôn tập ${subject === 'math' ? 'Số tự nhiên & Phép tính' : subject === 'vietnamese' ? 'Ghép từ & Đọc hiểu' : subject === 'ethics' ? 'Hành vi Đạo đức đúng/sai' : subject === 'nature_society' ? 'Thế giới Tự nhiên quanh em' : 'Ghép hình thiết bị công nghệ'}`,
            chapterTitle: 'Chủ đề 1: Khởi động năm học mới',
            gameType: subject === 'math' ? 'MATH_BUBBLE' : subject === 'vietnamese' ? 'WORD_MATCHING' : subject === 'ethics' ? 'ETHICS_SORTER' : subject === 'nature_society' ? 'QUIZ_EXPLORER' : 'TECH_PUZZLE',
            questionCount: 5,
            xpReward: 50
        },
        {
            id: `${grade}_${subject}_l2`,
            lessonNumber: 2,
            title: `Bài 2: ${subject === 'math' ? 'Ôn tập Phép nhân & Phép chia' : subject === 'vietnamese' ? 'Luyện từ và câu: Từ chỉ sự vật' : subject === 'ethics' ? 'Kính trọng thầy cô, giúp đỡ bạn bè' : subject === 'nature_society' ? 'Thực vật và Động vật quanh ta' : 'An toàn khi sử dụng đồ điện trong nhà'}`,
            chapterTitle: 'Chủ đề 2: Khám phá tri thức mới',
            gameType: subject === 'math' ? 'MATH_BUBBLE' : subject === 'vietnamese' ? 'WORD_MATCHING' : subject === 'ethics' ? 'ETHICS_SORTER' : subject === 'nature_society' ? 'QUIZ_EXPLORER' : 'TECH_PUZZLE',
            questionCount: 5,
            xpReward: 60
        },
        {
            id: `${grade}_${subject}_l3`,
            lessonNumber: 3,
            title: `Bài 3: ${subject === 'math' ? 'Ôn tập Phân số & Tính giá trị biểu thức' : subject === 'vietnamese' ? 'Điền từ vào chỗ trống & Tìm từ trái nghĩa' : subject === 'ethics' ? 'Giữ trật tự nơi công cộng' : subject === 'nature_society' ? 'Cơ thể người và thói quen sinh hoạt tốt' : 'Nhận biết các bộ phận của máy tính'}`,
            chapterTitle: 'Chủ đề 3: Vận dụng nâng cao',
            gameType: subject === 'math' ? 'MATH_BUBBLE' : subject === 'vietnamese' ? 'WORD_MATCHING' : subject === 'ethics' ? 'ETHICS_SORTER' : subject === 'nature_society' ? 'QUIZ_EXPLORER' : 'TECH_PUZZLE',
            questionCount: 5,
            xpReward: 75
        }
    ];

    res.json({
        success: true,
        grade,
        subject,
        data: lessonList
    });
};

module.exports = { getSubjects, getGrades, getLessons };
