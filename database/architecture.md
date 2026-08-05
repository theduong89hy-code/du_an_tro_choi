# KIẾN TRÚC CƠ SỞ DỮ LIỆU & HỆ THỐNG DỮ LIỆU NỀN TẢNG TRÒ CHƠI TIỂU HỌC

Tài liệu này mô tả chi tiết kiến trúc tầng Cơ sở dữ liệu và Luồng dữ liệu của Nền tảng Trò chơi Tương tác Tiểu học (Chương trình **Kết nối tri thức với cuộc sống**).

---

## 1. Tổng quan Kiến trúc Dữ liệu Đa tầng (Multi-Tier Storage Architecture)

Dựa trên mô hình hệ thống (dựa theo sơ đồ kiến trúc), hệ thống sử dụng kết hợp 4 công nghệ lưu trữ chuyên biệt:

```
+-----------------------------------------------------------------------------------+
|                            FRONTEND (WEB APPS / MOBILE)                            |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                        SECURITY & API GATEWAY / MIDDLEWARE                        |
+-----------------------------------------------------------------------------------+
                                         |
      +----------------------------------+----------------------------------+
      |                                  |                                  |
      v                                  v                                  v
+-----------------------+     +-----------------------+     +-----------------------+
|  Curriculum Service   |     | Game Engine Controller|     | Analytics Service     |
+-----------------------+     +-----------------------+     +-----------------------+
      |                                  |                                  |
      +------------------------+---------+--------+-------------------------+
                               |                  |
                               v                  v
+------------------------------------+      +------------------------------------+
|  1. PostgreSQL (Relational DB)     |      |  2. Redis (In-Memory Database)    |
|  - Users, Classes, Curriculum      |      |  - JWT Session tokens              |
|  - Games, Questions, Score ledger  |      |  - Realtime Leaderboard ZSET       |
|  - Badges, Gamification state      |      |  - Rate Limiter counters           |
+------------------------------------+      +------------------------------------+
                               |                  |
                               v                  v
+------------------------------------+      +------------------------------------+
|  3. MongoDB (Analytics Data Lake)  |      |  4. Cloud Storage / AWS S3         |
|  - Raw interaction clickstream     |      |  - Hình ảnh bài học (SVG/PNG)     |
|  - Micro-telemetry per question    |      |  - Hiệu ứng âm thanh (.mp3/.wav)   |
+------------------------------------+      +------------------------------------+
```

---

## 2. Chi tiết Các Thành phần Lưu trữ

### 2.1. PostgreSQL Main Database (Transactional Core)
- **Vai trò**: Lưu trữ thông tin cốt lõi yêu cầu tính toàn vẹn cao (ACID compliant).
- **Các Bảng Chính**:
  - `users`: Quản lý Học sinh, Giáo viên, Phụ huynh, Admin (XP, Streak).
  - `classes` & `class_students`: Quản lý danh sách lớp học & phân công học sinh.
  - `subjects`, `chapters`, `lessons`: Cây danh mục SGK Kết nối tri thức (Lớp 1 -> 5).
  - `games`, `questions`, `question_answers`: Ngân hàng trò chơi & câu hỏi tương tác.
  - `game_sessions`: Lịch sử chơi game và điểm số.
  - `badges` & `student_badges`: Hệ thống huy hiệu & phần thưởng.

### 2.2. Redis In-Memory Database (Caching & Real-time)
- **Cấu trúc dữ liệu Redis**:
  - `String`: Key `session:{token}` -> Cache thông tin JWT và quyền User.
  - `Sorted Set (ZSET)`: Key `leaderboard:grade_3` -> Lưu bảng xếp hạng XP thời gian thực (`ZADD`, `ZREVRANGE`).
  - `Hash`: Key `game:config:{game_id}` -> Cache cấu hình game & câu hỏi giảm tải cho PostgreSQL.

### 2.3. MongoDB Analytics Data Lake (Big Data Telemetry)
- **Khái niệm**: Mỗi lượt bấm, thời gian suy nghĩ từng câu hỏi, tọa độ click kéo thả được đẩy bất đồng bộ vào MongoDB dạng Document.
- **Lợi ích**: Giúp giáo viên & chuyên gia phân tích được câu hỏi nào quá khó với học sinh Lớp 1 hoặc học sinh bị hổng kiến thức ở bài dạy nào.

### 2.4. Cloud Storage / AWS S3 (Assets CDN)
- Chứa toàn bộ tài nguyên đa phương tiện: Hình ảnh minh họa SGK, âm thanh phát âm Tiếng Việt, tiếng vỗ tay kịch tính khi trả lời đúng toán học.

---

## 3. Chỉ mục (Indexes) & Tối ưu hóa Hiệu năng
1. Index theo `grade_level` và `total_xp DESC` phục vụ truy vấn Bảng xếp hạng.
2. Index Composite `(subject_id, grade_level, chapter_number)` giúp tải bài học nhanh chóng (< 10ms).
3. Foreign Keys với hành vi `ON DELETE CASCADE` đảm bảo dọn dẹp dữ liệu sạch sẻ khi xóa lớp/bài học.
