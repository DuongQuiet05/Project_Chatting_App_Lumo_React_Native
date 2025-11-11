create database project_react_native_lumo;
use project_react_native_lumo;

INSERT INTO role (id, role_name)
VALUES (1, 'ROLE_ADMIN'),
       (2, 'ROLE_MODERATOR'),
       (3, 'ROLE_USER');



# data account
INSERT INTO account
(id, full_name, display_name, email, phone, password, avatar_url, bio,
 status, last_online_at, presence_status,
 is_phone_verified, is_email_verified,
 last_email_changed_at, last_phone_changed_at,
 created_at, updated_at)
VALUES
    (5,  'Nguyễn Đức Minh',  'minh.ngd',    'nguyenducminh@gmail.com',      '0912345678', 'duong123@1',  NULL, 'Sinh viên năm 3, thích code và cà phê.',          'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (6,  'Trần Thị Hồng',    'hong.tran',   'tranthihong.vn@gmail.com',     '0398123456', 'duong123@2',  NULL, 'Designer part-time, mê UI/UX.',                   'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (7,  'Lê Hoàng Anh',     'anh.leh',     'lehoanganh.dev@gmail.com',     '0379987654', 'duong123@3',  NULL, 'Thích làm backend và đá banh cuối tuần.',         'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (8,  'Phạm Thuỳ Linh',   'thuy.linh',   'phamthuylinh.work@gmail.com',  '0837123456', 'duong123@4',  NULL, 'Product manager tương lai, thích tổ chức.',        'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (9,  'Bùi Văn Quý',      'quy.bv',      'bui.vanquy@gmail.com',         '0356677889', 'duong123@5',  NULL, 'Yêu âm nhạc, làm dev part-time.',                 'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (10, 'Đỗ Ngọc Huy',      'huy.do',      'dongochuy.dev@gmail.com',      '0701234567', 'duong123@6',  NULL, 'Đang làm project cá nhân về chat app.',           'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (11, 'Vũ Thị Mai',       'mai.vu',      'vuthimai.studio@gmail.com',    '0893344556', 'duong123@7',  NULL, 'Freelancer thiết kế, thích phong cách minimal.',   'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (12, 'Hà Minh Khang',    'khang.ha',    'haminhkhang@gmail.com',        '0945566778', 'duong123@8',  NULL, 'Đam mê an ninh mạng và thuật toán.',             'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (13, 'Ngô Thế Dương',    'the.duong',   'ngotheduong.info@gmail.com',   '0329988776', 'duong123@9',  NULL, 'Thích đọc sách kỹ thuật và lịch sử.',            'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW()),
    (14, 'Phan Khánh Long',  'khanh.long',  'phankhanhlong.mail@gmail.com', '0901122334', 'duong123@10', NULL, 'Tester kiêm QA, hơi cầu toàn nhưng khá chill.',   'NOT_ACTIVATED', NULL, NULL, 0, 0, NULL, NULL, NOW(), NOW());


INSERT INTO account_role (account_id, role_id)
VALUES
    (5, 3),
    (6, 3),
    (7, 3),
    (8, 3),
    (9, 3),
    (10, 3),
    (11, 3),
    (12, 3),
    (13, 3),
    (14, 3);


insert into reaction (name, symbol)
values
    ('Love', '❤️'),
    ('Like', '👍'),
    ('Haha', '😂'),
    ('Wow', '😮'),
    ('Sad', '😢'),
    ('Pray', '🙏'),
    ('Angry', '😡'),
    ('Fire', '🔥'),
    ('Clap', '👏'),
    ('Star', '⭐');
