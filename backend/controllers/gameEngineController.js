/**
 * Game Engine Controller - Điều hướng trò chơi, chấm điểm & Gamification
 */

// Ngân hàng câu hỏi game đa dạng bám sát SGK Kết nối tri thức
const GAME_QUESTION_BANK = {
    // 🧮 TOÁN HỌC
    MATH_BUBBLE: [
        {
            id: 'm1',
            questionText: 'Tính giá trị của phép tính: 25 + 47 = ?',
            options: ['62', '72', '74', '82'],
            correctAnswer: '72',
            explanation: '25 + 47: Lấy 5 cộng 7 bằng 12 (viết 2 nhớ 1); 2 cộng 4 bằng 6 thêm 1 bằng 7. Kết quả = 72.',
            xp: 15
        },
        {
            id: 'm2',
            questionText: 'Tìm x biết: x × 6 = 54',
            options: ['7', '8', '9', '6'],
            correctAnswer: '9',
            explanation: 'Muốn tìm thừa số chưa biết x, ta lấy tích chia cho thừa số đã biết: 54 : 6 = 9.',
            xp: 15
        },
        {
            id: 'm3',
            questionText: 'Rút gọn phân số 12/16 về phân số tối giản:',
            options: ['3/4', '6/8', '2/3', '4/5'],
            correctAnswer: '3/4',
            explanation: 'Chia cả tử số và mẫu số cho 4: (12 : 4) / (16 : 4) = 3/4.',
            xp: 20
        },
        {
            id: 'm4',
            questionText: 'Số liền sau của 9999 là số nào?',
            options: ['9998', '10000', '10001', '9900'],
            correctAnswer: '10000',
            explanation: 'Số liền sau bằng số đã cho cộng thêm 1 đơn vị: 9999 + 1 = 10000.',
            xp: 15
        },
        {
            id: 'm5',
            questionText: 'Một hình vuông có cạnh dài 8 cm. Chu vi hình vuông đó là:',
            options: ['16 cm', '24 cm', '32 cm', '64 cm'],
            correctAnswer: '32 cm',
            explanation: 'Chu vi hình vuông = Độ dài 1 cạnh × 4 = 8 × 4 = 32 cm.',
            xp: 20
        }
    ],

    // 📖 TIẾNG VIỆT
    WORD_MATCHING: [
        {
            id: 'v1',
            questionText: 'Chọn từ viết đúng chính tả Tiếng Việt trong các từ sau:',
            options: ['Siêng năng', 'Xinh xắn', 'Sôn xao', 'Xao xuyến'],
            correctAnswer: 'Siêng năng',
            explanation: '"Siêng năng" chỉ sự chăm chỉ, cần cù. Các từ khác viết đúng là: Xôn xao, Xao xuyến.',
            xp: 15
        },
        {
            id: 'v2',
            questionText: 'Từ nào dưới đây ĐỒNG NGHĨA với từ "Chăm chỉ"?',
            options: ['Lười biếng', 'Cần cù', 'Dũng cảm', 'Trung thực'],
            correctAnswer: 'Cần cù',
            explanation: '"Cần cù" và "Chăm chỉ" cùng mang nghĩa chịu khó làm việc, học tập.',
            xp: 15
        },
        {
            id: 'v3',
            questionText: 'Điền từ còn thiếu vào câu ca dao: "Công cha như núi ..... nương"',
            options: ['Thái Sơn', 'Hồng Lĩnh', 'Ngọc Linh', 'Bạch Mã'],
            correctAnswer: 'Thái Sơn',
            explanation: 'Câu ca dao trọn vẹn: "Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong nguồn chảy ra".',
            xp: 20
        },
        {
            id: 'v4',
            questionText: 'Trong câu: "Bạn Nam đang say sưa đọc sách ở thư viện", từ chỉ HOẠT ĐỘNG là:',
            options: ['Bạn Nam', 'đọc sách', 'thư viện', 'say sưa'],
            correctAnswer: 'đọc sách',
            explanation: '"Đọc sách" là động từ chỉ hoạt động của con người.',
            xp: 15
        }
    ],

    // ❤️ ĐẠO ĐỨC
    ETHICS_SORTER: [
        {
            id: 'e1',
            questionText: 'Khi thấy bạn bị ngã trên sân trường, em nên làm gì?',
            options: [
                'Chạy đến nâng bạn dậy và hỏi thăm',
                'Bỏ đi chỗ khác coi như không thấy',
                'Cười chê bạn trước mặt mọi người',
                'Đứng nhìn mà không giúp đỡ'
            ],
            correctAnswer: 'Chạy đến nâng bạn dậy và hỏi thăm',
            explanation: 'Giúp đỡ bạn bè khi gặp khó khăn là biểu hiện của tình bạn đẹp và lòng nhân ái.',
            xp: 20
        },
        {
            id: 'e2',
            questionText: 'Hành vi nào dưới đây thể hiện sự LỊCH SỰ KHI GIAO TIẾP?',
            options: [
                'Nói tranh lượt khi người khác đang nói',
                'Lắng nghe và dùng lời nói nhẹ nhàng, dạ thưa',
                'Nói khoác tay khi thưa chuyện với thầy cô',
                'Nói trống không với người lớn tuổi'
            ],
            correctAnswer: 'Lắng nghe và dùng lời nói nhẹ nhàng, dạ thưa',
            explanation: 'Dạ thưa và lễ phép với người lớn là nét đẹp văn hóa đạo đức tiểu học.',
            xp: 20
        }
    ],

    // 🌿 TỰ NHIÊN & XÃ HỘI
    QUIZ_EXPLORER: [
        {
            id: 'n1',
            questionText: 'Cơ quan nào trong cơ thể người có chức năng co bóp bơm máu đi nuôi cơ thể?',
            options: ['Lá phổi', 'Trái tim', 'Dạ dày', 'Bộ não'],
            correctAnswer: 'Trái tim',
            explanation: 'Trái tim thuộc hệ tuần hoàn, hoạt động liên tục để bơm máu chứa oxy và chất dinh dưỡng.',
            xp: 15
        },
        {
            id: 'n2',
            questionText: 'Thực vật cần những yếu tố nào sau đây để quang hợp và phát triển?',
            options: [
                'Ánh sáng mặt trời, nước, không khí và đất',
                'Chỉ cần nước ngọt',
                'Chỉ cần bóng tối',
                'Không cần không khí'
            ],
            correctAnswer: 'Ánh sáng mặt trời, nước, không khí và đất',
            explanation: 'Cây xanh cần có đủ ánh sáng, nước, chất dinh dưỡng trong đất và CO2 để xanh tốt.',
            xp: 20
        }
    ],

    // 💻 CÔNG NGHỆ
    TECH_PUZZLE: [
        {
            id: 't1',
            questionText: 'Khi tay đang bị ướt nước, em KHÔNG NÊN làm điều nào sau đây?',
            options: [
                'Chạm vào ổ cắm điện hoặc phích cắm điện',
                'Lau tay bằng khăn khô',
                'Tắt quạt bằng điều khiển từ xa',
                'Đọc sách học tập'
            ],
            correctAnswer: 'Chạm vào ổ cắm điện hoặc phích cắm điện',
            explanation: 'Nước dẫn điện tốt! Tay ướt rờ vào thiết bị điện nguy cơ bị điện giật cao.',
            xp: 20
        },
        {
            id: 't2',
            questionText: 'Bộ phận nào của máy tính giúp em di chuyển con trỏ trên màn hình?',
            options: ['Bàn phím (Keyboard)', 'Chuột máy tính (Mouse)', 'Màn hình (Monitor)', 'Thân máy (CPU)'],
            correctAnswer: 'Chuột máy tính (Mouse)',
            explanation: 'Chuột máy tính điều khiển con trỏ để thao tác chọn các phần mềm và trò chơi.',
            xp: 15
        }
    ]
};

// GET /api/game/start?gameType=MATH_BUBBLE
const getGameQuestions = (req, res) => {
    const { gameType = 'MATH_BUBBLE' } = req.query;
    const questions = GAME_QUESTION_BANK[gameType] || GAME_QUESTION_BANK['MATH_BUBBLE'];

    res.json({
        success: true,
        gameType,
        totalQuestions: questions.length,
        timeLimitSeconds: 180,
        data: questions
    });
};

// POST /api/game/submit
const submitGameResult = (req, res) => {
    const { studentId, gameType, score, correctCount, totalQuestions, durationSeconds } = req.body;

    const xpEarned = Math.round(score * 1.5) + (correctCount * 5);
    const newStreak = 6; // Demo streak increment

    let unlockedBadge = null;
    if (score >= 80) {
        unlockedBadge = {
            id: 'badge_star_student',
            title: '🌟 Ngôi Sao Tri Thức',
            description: 'Đạt trên 80% điểm số trong bài tập tương tác SGK Kết nối tri thức!'
        };
    }

    res.json({
        success: true,
        summary: {
            score,
            correctCount,
            totalQuestions,
            xpEarned,
            currentStreak: newStreak,
            durationSeconds,
            unlockedBadge
        }
    });
};

module.exports = { getGameQuestions, submitGameResult };
