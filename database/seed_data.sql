-- =====================================================================
-- SEED DATA: Dữ liệu mẫu bám sát SGK Kết nối tri thức với cuộc sống (Lớp 1 - 5)
-- Môn học: Toán, Tiếng Việt, Đạo đức, Tự nhiên & Xã hội, Công nghệ
-- =====================================================================

-- 1. SEED SUBJECTS
INSERT INTO subjects (id, name_vi, icon_name, theme_color, description, order_index) VALUES
('math', 'Toán Học', 'calculator', '#4F46E5', 'Số tự nhiên, hình học, phép tính, phân số và toán đố vui', 1),
('vietnamese', 'Tiếng Việt', 'book-open', '#E11D48', 'Luyện từ và câu, chính tả, đọc hiểu, từ đồng nghĩa', 2),
('ethics', 'Đạo Đức', 'heart', '#059669', 'Rèn luyện nhân cách, hành vi văn minh, lòng hiếu thảo', 3),
('nature_society', 'Tự Nhiên & Xã Hội', 'globe', '#D97706', 'Khám phá tự nhiên, cơ thể người, gia đình và môi trường', 4),
('technology', 'Công Nghệ & Tin Học', 'cpu', '#0284C7', 'Dụng cụ thủ công, đồ dùng gia đình, an toàn công nghệ', 5)
ON CONFLICT (id) DO NOTHING;

-- 2. SEED BADGES
INSERT INTO badges (id, title, description, icon_url, required_xp) VALUES
('math_rookie', 'Tập sự Toán học', 'Hoàn thành 3 trò chơi Toán lớp 1', '⭐', 100),
('math_master', 'Bậc thầy Số học', 'Đạt 500 điểm môn Toán các lớp', '👑', 500),
('vietnamese_scholar', 'Trạng nguyên Tiếng Việt', 'Hoàn thành xuất sắc các trò ghép từ', '📜', 300),
('nature_explorer', 'Nhà khám phá Tự nhiên', 'Trả lời đúng 10 câu hỏi Tự nhiên & Xã hội', '🌍', 250),
('ethics_star', 'Ngôi sao Đạo đức', 'Đạt điểm tối đa trò chơi Phân loại hành vi', '💖', 200),
('tech_genius', 'Kĩ sư Tí hon', 'Hoàn thành thử thách Công nghệ & Dụng cụ', '🛠️', 200)
ON CONFLICT (id) DO NOTHING;

-- 3. SEED USERS (Học sinh & Giáo viên mẫu)
INSERT INTO users (id, username, password_hash, full_name, role, grade_level, total_xp, current_streak) VALUES
('11111111-1111-1111-1111-111111111111', 'giaovien_nguyenvana', '$2a$10$hashedpassword', 'Cô Nguyễn Thị Mai', 'TEACHER', 'GRADE_3', 0, 0),
('22222222-2222-2222-2222-222222222222', 'hocsinh_minhanh', '$2a$10$hashedpassword', 'Trần Minh Anh (Lớp 3A)', 'STUDENT', 'GRADE_3', 450, 5),
('33333333-3333-3333-3333-333333333333', 'hocsinh_baonam', '$2a$10$hashedpassword', 'Lê Bảo Nam (Lớp 5B)', 'STUDENT', 'GRADE_5', 820, 12)
ON CONFLICT (id) DO NOTHING;

-- 4. SEED SAMPLE CHAPTERS & LESSONS (KẾT NỐI TRI THỨC)

-- TOÁN LỚP 1: Ôn tập các số trong phạm vi 10
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c1010000-0000-0000-0000-000000000001', 'math', 'GRADE_1', 1, 'Chủ đề 1: Các số từ 0 đến 10', 'Nhận biết, đếm và so sánh các số trong phạm vi 10')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l1010000-0000-0000-0000-000000000001', 'c1010000-0000-0000-0000-000000000001', 1, 'Bài 1: Ôn tập các số tự nhiên trong phạm vi 10', 'Đếm bóng, so sánh lớn bé và phép cộng trừ đơn giản')
ON CONFLICT DO NOTHING;

-- TOÁN LỚP 3: Ôn tập phép tính & Phân số
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c1030000-0000-0000-0000-000000000001', 'math', 'GRADE_3', 1, 'Chủ đề 2: Phép nhân và phép chia trong phạm vi 1000', 'Bảng nhân 6, 7, 8, 9 và tính nhẩm nhanh')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l1030000-0000-0000-0000-000000000001', 'c1030000-0000-0000-0000-000000000001', 2, 'Bài 2: Ôn tập các phép tính với số tự nhiên', 'Thực hành tính nhẩm nhanh phép cộng, trừ, nhân, chia')
ON CONFLICT DO NOTHING;

-- TOÁN LỚP 5: Ôn tập Phân số & Số thập phân
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c1050000-0000-0000-0000-000000000001', 'math', 'GRADE_5', 1, 'Chủ đề 1: Ôn tập và bổ sung về phân số', 'Khái niệm phân số, phân số bằng nhau, quy đồng và phép tính phân số')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l1050000-0000-0000-0000-000000000001', 'c1050000-0000-0000-0000-000000000001', 3, 'Bài 3: Ôn tập Phân số & Phép tính Phân số', 'Rút gọn, quy đồng mẫu số và cộng trừ hai phân số khác mẫu')
ON CONFLICT DO NOTHING;

-- TIẾNG VIỆT LỚP 2, 3, 4
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c2030000-0000-0000-0000-000000000001', 'vietnamese', 'GRADE_3', 1, 'Chủ đề 1: Mái trường mến yêu', 'Luyện từ và câu, mở rộng vốn từ Trường học, từ chỉ hoạt động')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l2030000-0000-0000-0000-000000000001', 'c2030000-0000-0000-0000-000000000001', 1, 'Bài 1: Ghép từ & Ôn tập Từ chỉ sự vật, hoạt động', 'Trò chơi ghép từ ghép, từ phức và nối từ đúng câu')
ON CONFLICT DO NOTHING;

-- ĐẠO ĐỨC LỚP 3
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c3030000-0000-0000-0000-000000000001', 'ethics', 'GRADE_3', 1, 'Chủ đề: Kính trọng thầy cô, yêu quý bạn bè', 'Hành vi ứng xử văn minh trong nhà trường')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l3030000-0000-0000-0000-000000000001', 'c3030000-0000-0000-0000-000000000001', 1, 'Bài 1: Phân loại hành vi Đăng & Sai', 'Trò chơi kéo thả phân loại các tình huống ứng xử tốt/xấu')
ON CONFLICT DO NOTHING;

-- TỰ NHIÊN VÀ XÃ HỘI LỚP 3
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c4030000-0000-0000-0000-000000000001', 'nature_society', 'GRADE_3', 1, 'Chủ đề: Thực vật và Động vật', 'Đặc điểm sinh trưởng, phân loại loài cây và con vật xung quanh')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l4030000-0000-0000-0000-000000000001', 'c4030000-0000-0000-0000-000000000001', 1, 'Bài 1: Khám phá Thế giới Tự nhiên quanh em', 'Đố vui hình ảnh nhận biết cây cối và các loài động vật')
ON CONFLICT DO NOTHING;

-- CÔNG NGHỆ LỚP 4
INSERT INTO chapters (id, subject_id, grade_level, chapter_number, title, description) VALUES
('c5040000-0000-0000-0000-000000000001', 'technology', 'GRADE_4', 1, 'Chủ đề: Đồ dùng trong gia đình & Khám phá Kỹ thuật', 'Nhận biết vật liệu, quy tắc an toàn điện và lắp ghép mô hình')
ON CONFLICT DO NOTHING;

INSERT INTO lessons (id, chapter_id, lesson_number, title, summary) VALUES
('l5040000-0000-0000-0000-000000000001', 'c5040000-0000-0000-0000-000000000001', 1, 'Bài 1: Ghép hình thiết bị & An toàn Công nghệ', 'Ghép nối tên thiết bị với công dụng và quy tắc sử dụng an toàn')
ON CONFLICT DO NOTHING;
