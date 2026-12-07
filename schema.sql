-- =====================================================================
-- Lá Chắn Số · Cấu trúc cơ sở dữ liệu cho Supabase (PostgreSQL)
-- Cách dùng: Supabase > SQL Editor > New query > dán toàn bộ file này > Run.
-- Chạy lại nhiều lần vẫn an toàn (chỉ tạo khi chưa có).
-- server.js cũng tự chạy file này khi khởi động nếu thấy bảng chưa có.
-- =====================================================================

-- 1) Tài khoản. Mật khẩu chỉ lưu bản băm bcrypt, không bao giờ lưu nguyên văn.
create table if not exists public.accounts (
  id             bigint generated always as identity primary key,
  username       text not null unique check (username ~ '^[a-z0-9._]{4,30}$'),
  display_name   text not null check (char_length(display_name) between 2 and 50),
  role           text not null default 'citizen' check (role in ('citizen', 'volunteer', 'reviewer')),
  password_hash  text not null,
  is_seed        boolean not null default false,       -- tài khoản cán bộ mẫu cho buổi demo
  created_at     timestamptz not null default now(),
  last_login     timestamptz
);

-- 2) Người thân tin cậy. Số điện thoại được server mã hóa AES-256-GCM trước khi lưu.
--    phone_hash (HMAC) chỉ để chống trùng số, không giải ngược ra số được.
create table if not exists public.contacts (
  id          bigint generated always as identity primary key,
  account_id  bigint not null references public.accounts(id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 50),
  phone_enc   text not null,
  phone_hash  text not null,
  preferred   boolean not null default false,
  position    smallint not null default 0,
  created_at  timestamptz not null default now(),
  unique (account_id, phone_hash)
);
create index if not exists contacts_account_idx on public.contacts (account_id, position);

-- 3) Báo cáo lừa đảo. account_id = null nghĩa là gửi ẩn danh.
--    code là mã tra cứu LCS-XXXX-XXXX-XXXX; tra cứu dùng code_hash (SHA-256).
create table if not exists public.reports (
  id                  uuid primary key default gen_random_uuid(),
  code                text not null unique check (code ~ '^LCS-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$'),
  code_hash           text not null unique,
  account_id          bigint references public.accounts(id) on delete set null,
  category            text not null check (category in ('fake_authority', 'fake_job', 'phishing', 'fake_gift', 'investment', 'other')),
  indicator_type      text not null check (indicator_type in ('phone', 'url', 'bank', 'message', 'other')),
  indicator           text not null check (char_length(indicator) between 3 and 600),
  description         text not null check (char_length(description) between 20 and 1200),
  ward                text not null default '',
  province            text not null default 'Đồng Nai',
  status              text not null default 'PENDING_VERIFICATION'
                      check (status in ('PENDING_VERIFICATION', 'UNDER_REVIEW', 'VERIFIED', 'INSUFFICIENT_EVIDENCE', 'REJECTED')),
  reject_reason       text,                                  -- bắt buộc khi status = REJECTED
  possible_duplicate  boolean not null default false,
  has_evidence        boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  constraint reject_needs_reason check (status <> 'REJECTED' or char_length(coalesce(reject_reason, '')) >= 10)
);
create index if not exists reports_account_idx   on public.reports (account_id, created_at desc);
create index if not exists reports_status_idx    on public.reports (status, created_at desc);
create index if not exists reports_indicator_idx on public.reports (lower(indicator));

-- 4) Lịch sử xử lý báo cáo: mỗi lần cán bộ đổi trạng thái là một dòng.
create table if not exists public.report_history (
  id              bigint generated always as identity primary key,
  report_id       uuid not null references public.reports(id) on delete cascade,
  actor           text not null,                         -- tên đăng nhập của cán bộ
  from_status     text not null,
  to_status       text not null,
  reason          text not null,
  evidence_basis  text not null default '',
  created_at      timestamptz not null default now()
);
create index if not exists report_history_report_idx on public.report_history (report_id, created_at);

-- 4b) Nâng cấp lần 7: liên kết email / số điện thoại để lấy lại mật khẩu.
--     Chạy lại an toàn trên database cũ (chỉ thêm cột khi chưa có).
--     *_enc: mã hóa AES-256-GCM bằng khóa của server; *_hash: HMAC để tìm tài khoản khi quên mật khẩu.
--     Mỗi email / số điện thoại chỉ liên kết được với một tài khoản.
alter table public.accounts add column if not exists email_enc        text;
alter table public.accounts add column if not exists email_hash       text;
alter table public.accounts add column if not exists email_linked_at  timestamptz;
alter table public.accounts add column if not exists phone_enc        text;
alter table public.accounts add column if not exists phone_hash       text;
alter table public.accounts add column if not exists phone_linked_at  timestamptz;
alter table public.accounts add column if not exists pw_changed_at    timestamptz;
create unique index if not exists accounts_email_hash_key on public.accounts (email_hash) where email_hash is not null;
create unique index if not exists accounts_phone_hash_key on public.accounts (phone_hash) where phone_hash is not null;
-- Mã xác minh 6 số chỉ giữ trong bộ nhớ máy chủ 10 phút (không lưu vào database).

-- 4c) Nâng cấp lần 37: ảnh bằng chứng đính kèm báo cáo (1 ảnh / báo cáo, tối đa 2 MB).
--     Ảnh được mã hóa AES-256-GCM bằng khóa của server trước khi lưu, chỉ cán bộ kiểm duyệt xem được.
create table if not exists public.report_evidence (
  report_id   uuid primary key references public.reports(id) on delete cascade,
  mime        text not null check (mime in ('image/jpeg', 'image/png', 'image/webp')),
  size_bytes  integer not null check (size_bytes > 0 and size_bytes <= 2097152),
  data_enc    bytea not null,                            -- iv(12) + tag(16) + dữ liệu đã mã hóa
  created_at  timestamptz not null default now()
);

-- 4d) Nâng cấp lần 43: tiến độ Học 1 phút theo tài khoản (chỉ lưu mã các bài đã hoàn thành).
create table if not exists public.learn_progress (
  account_id  bigint primary key references public.accounts(id) on delete cascade,
  lessons     text[] not null default '{}' check (cardinality(lessons) <= 20),
  updated_at  timestamptz not null default now()
);

-- 4e) Nâng cấp v45: tiến độ Minigame theo tài khoản (trạng thái trò chơi dạng JSON, tối đa ~60 KB).
create table if not exists public.game_progress (
  account_id  bigint primary key references public.accounts(id) on delete cascade,
  state       jsonb not null,
  updated_at  timestamptz not null default now()
);

-- 5) Bật Row Level Security và KHÔNG tạo policy nào:
--    khóa "anon"/"publishable" công khai của Supabase không đọc được các bảng này.
--    server.js kết nối bằng chuỗi DATABASE_URL (vai trò postgres) nên vẫn đọc ghi bình thường.
alter table public.accounts       enable row level security;
alter table public.contacts       enable row level security;
alter table public.reports        enable row level security;
alter table public.report_history enable row level security;
alter table public.report_evidence enable row level security;
alter table public.learn_progress enable row level security;
alter table public.game_progress  enable row level security;
