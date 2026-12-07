/* LCS tài khoản (dùng chung mọi trang).
   Hai chế độ, tự chọn:
   1) MÁY CHỦ (mở qua http://localhost sau khi chạy "node server.js"): tài khoản và người thân lưu ở file
      data/accounts.lcsdb, mã hóa AES-256-GCM, mật khẩu băm scrypt. Trình duyệt chỉ giữ cookie phiên HttpOnly.
   2) TRÌNH DUYỆT (mở trực tiếp file HTML): trình duyệt không cho trang ghi file ra ổ đĩa, nên tạm lưu trong
      localStorage của máy này, mật khẩu băm PBKDF2-SHA256 có muối. Chỉ dùng để trình diễn. */
(function () {
    "use strict";
    var KA = "lcs_accounts", KS = "lcs_session", KC = "lcs_srv_user", KNAV = "lcs_nav_auth", TTL = 8 * 3600 * 1000, ITER = 120000;
    var ROLE = { citizen: "Người dân", volunteer: "Đội tình nguyện", reviewer: "Cán bộ kiểm duyệt" };
    var SEED = [];
    var DEMO_PW = "";
    var SERVER = /^https?:$/.test(location.protocol);
    var srv = { user: null, contacts: [], ready: false };
    try { srv.user = JSON.parse(sessionStorage.getItem(KC)) || null; } catch (e) { }

    function syncNavCache(user) {
        try {
            if (user && (user.name || user.role)) {
                sessionStorage.setItem(KNAV, JSON.stringify({ name: user.name || "", role: user.role || null }));
            } else {
                sessionStorage.removeItem(KNAV);
            }
        } catch (e) { }
    }

    function read(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
    function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
    function b64(buf) { var s = "", a = new Uint8Array(buf); for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
    function unb64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
    function salt() { var a = new Uint8Array(16); crypto.getRandomValues(a); return b64(a); }
    function needCrypto() { if (!(window.crypto && crypto.subtle)) throw new Error("Trình duyệt chưa hỗ trợ mã hóa mật khẩu. Hãy mở bằng Chrome hoặc Edge bản mới."); }
    async function hash(pw, s) {
        needCrypto();
        var key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
        return b64(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unb64(s), iterations: ITER }, key, 256));
    }
    function same(a, b) { if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
    var norm = function (u) { return String(u || "").trim().toLowerCase(); };
    var USERNAME_ERR = "Tên đăng nhập 4–24 ký tự, chỉ gồm chữ không dấu, số và gạch dưới (_), không chứa dấu chấm hay @, và có ít nhất 1 chữ cái.";
    function isValidUsernameLocal(u) {
        return /^[a-z0-9_]{4,24}$/.test(u) && /[a-z]/.test(u);
    }
    function normEmailLocal(v) {
        var s = String(v || "").trim().toLowerCase();
        return s.length <= 254 && /^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(s) ? s : "";
    }
    function normPhoneLocal(v) {
        var s = String(v || "").trim();
        if (!/^[+0-9\s().-]+$/.test(s)) return "";
        var n = s.replace(/[\s().-]/g, "");
        if (/^0[35789]\d{8}$/.test(n)) return "+84" + n.slice(1);
        if (/^\+84[35789]\d{8}$/.test(n)) return n;
        return "";
    }
    function pub(a) { return a ? { username: a.username, name: a.name, role: a.role, roleLabel: ROLE[a.role] || a.role, staff: a.role !== "citizen" } : null; }

    /* ---------- Chế độ máy chủ ---------- */
    async function call(method, route, data) {
        var r;
        try { r = await fetch("/api/lcs/" + route, { method: method, credentials: "same-origin", cache: "no-store", headers: data ? { "Content-Type": "application/json" } : {}, body: data ? JSON.stringify(data) : undefined }); }
        catch (e) { throw new Error("Không kết nối được máy chủ Lá Chắn Số. Vui lòng thử lại sau."); }
        var j = null; try { j = await r.json(); } catch (e) { }
        if (!r.ok) { var err = new Error((j && j.message) || "Máy chủ không xử lý được yêu cầu."); if (j && j.fields) err.fields = j.fields; err.status = r.status; throw err; }
        return j || {};
    }
    function setSrv(user, contacts) {
        srv.user = user || null; srv.contacts = Array.isArray(contacts) ? contacts : [];
        try { user ? sessionStorage.setItem(KC, JSON.stringify(user)) : sessionStorage.removeItem(KC); } catch (e) { }
        syncNavCache(user);
    }
    function probe() {
        return fetch("/api/lcs/session", { credentials: "same-origin", cache: "no-store" }).then(function (r) {
            if (!r.ok) throw 0; return r.json();
        }).then(function (j) {
            if (!j || j.mode !== "server") throw 0;
            setSrv(j.user, j.contacts); srv.ready = true; changed();
        }).catch(function () { SERVER = false; try { sessionStorage.removeItem(KC); } catch (e) { } syncNavCache(localSession()); changed(); });
    }

    /* ---------- Chế độ trình duyệt ---------- */
    async function ensureSeed() {
        var acc = read(KA, {}), ch = false;
        for (var i = 0; i < SEED.length; i++) {
            var s = SEED[i];
            if (!acc[s.username]) { var sl = salt(); acc[s.username] = { username: s.username, name: s.name, role: s.role, salt: sl, hash: await hash(DEMO_PW, sl), seed: true, created: new Date().toISOString() }; ch = true; }
        }
        if (ch) write(KA, acc);
    }
    function localSession() {
        var s = read(KS, null);
        if (!s || !s.username || !(s.exp > Date.now())) return null;
        return pub(read(KA, {})[s.username]);
    }

    /* ---------- Giao diện chung (giữ nguyên cho mọi trang) ---------- */
    function session() { return SERVER ? (srv.user ? pub(srv.user) : null) : localSession(); }
    async function login(username, pw) {
        if (SERVER) { var j = await call("POST", "login", { username: username, password: pw }); setSrv(j.user, j.contacts); changed(); return session(); }
        var raw = String(username || "").trim();
        var pass = String(pw || "");
        var failMsg = "Tên đăng nhập, email, số điện thoại hoặc mật khẩu không đúng.";
        if (!raw || !pass) throw new Error(failMsg);

        // Kiểm tra hợp lệ NGAY LẬP TỨC trước khi đọc tài khoản / băm mật khẩu
        var mode = null, normId = null;
        if (raw.indexOf("@") >= 0) {
            normId = normEmailLocal(raw);
            if (normId) mode = "email";
        } else {
            normId = normPhoneLocal(raw);
            if (normId) {
                mode = "phone";
            } else {
                var cand = norm(raw);
                if (isValidUsernameLocal(cand)) {
                    mode = "username";
                    normId = cand;
                }
            }
        }
        if (!mode || !normId) throw new Error(failMsg);

        await ensureSeed();
        var allAcc = read(KA, {});
        var u = null;
        if (mode === "email") {
            Object.keys(allAcc).forEach(function (k) { if (!u && allAcc[k] && allAcc[k].email === normId) u = k; });
        } else if (mode === "phone") {
            Object.keys(allAcc).forEach(function (k) { if (!u && allAcc[k] && allAcc[k].phone === normId) u = k; });
        } else {
            if (allAcc[normId]) u = normId;
        }

        var a = u ? allAcc[u] : null;
        if (!a) throw new Error(failMsg);
        var h = await hash(pass, a.salt);
        if (!same(h, a.hash)) throw new Error(failMsg);
        if (!write(KS, { username: u, exp: Date.now() + TTL })) throw new Error("Trình duyệt đang chặn lưu dữ liệu nên chưa đăng nhập được.");
        var cur = session(); syncNavCache(cur); changed(); return cur;
    }
    async function register(o) {
        if (SERVER) {
            var payload = {
                name: o.name,
                username: o.username,
                email: o.email,
                phone: o.phone,
                password: o.password,
                confirm: o.confirm
            };
            if (o.step) payload.step = o.step;
            if (o.email_code) payload.email_code = o.email_code;
            if (o.phone_code) payload.phone_code = o.phone_code;
            var j = await call("POST", "register", payload);
            if (j && j.need_otp) return j;
            setSrv(j.user, j.contacts);
            changed();
            return session();
        }
        var name = String(o.name || "").trim(), u = norm(o.username), pw = String(o.password || ""), errors = {};
        if (name.length < 2 || name.length > 50) errors.name = "Tên hiển thị từ 2 đến 50 ký tự.";
        if (!isValidUsernameLocal(u)) errors.username = USERNAME_ERR;
        if (pw.length < 8 || !/[A-Za-z]/.test(pw) || !/\d/.test(pw)) errors.password = "Mật khẩu tối thiểu 8 ký tự, có cả chữ và số.";
        if (pw !== String(o.confirm || "")) errors.confirm = "Mật khẩu nhập lại chưa khớp.";
        await ensureSeed();
        var acc = read(KA, {});
        if (!errors.username && acc[u]) errors.username = "Tên đăng nhập này đã có người dùng.";
        if (Object.keys(errors).length) { var e = new Error("Vui lòng kiểm tra lại thông tin."); e.fields = errors; throw e; }
        var sl = salt();
        acc[u] = { username: u, name: name, role: "citizen", salt: sl, hash: await hash(pw, sl), created: new Date().toISOString() };
        if (!write(KA, acc)) throw new Error("Trình duyệt đang chặn lưu dữ liệu nên chưa tạo được tài khoản.");
        write(KS, { username: u, exp: Date.now() + TTL });
        var cur = session(); syncNavCache(cur); changed(); return cur;
    }
    function logout() {
        syncNavCache(null);
        if (SERVER) { setSrv(null, []); call("POST", "logout", {}).catch(function () { }); changed(); return; }
        try { localStorage.removeItem(KS); } catch (e) { } changed();
    }
    function contacts() {
        var s = session(); if (!s) return [];
        if (SERVER) return srv.contacts.map(function (c) { return { name: c.name, phone: c.phone, preferred: !!c.preferred }; });
        return read("lcs_contacts:" + s.username, []);
    }
    function saveContacts(list) {
        var s = session(); if (!s) return false;
        list = (list || []).slice(0, 10);
        if (SERVER) {
            srv.contacts = list.map(function (c) { return { name: c.name, phone: c.phone, preferred: !!c.preferred }; });
            call("PUT", "contacts", { contacts: srv.contacts }).then(function (j) { srv.contacts = j.contacts || srv.contacts; })
                .catch(function (e) { if (e.status === 401) { setSrv(null, []); changed(); } try { window.dispatchEvent(new CustomEvent("lcs:save-error", { detail: e.message })); } catch (x) { } });
            return true;
        }
        return write("lcs_contacts:" + s.username, list);
    }

    /* ---------- Báo cáo: mã tra cứu, lịch sử theo tài khoản, kiểm duyệt ---------- */
    var RK = "lcs_reports", ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var STATUS = { PENDING_VERIFICATION: "Chờ xác minh", UNDER_REVIEW: "Đang xác minh", VERIFIED: "Đã xác minh", INSUFFICIENT_EVIDENCE: "Chưa đủ căn cứ", REJECTED: "Bị từ chối" };
    var CATS = { fake_authority: "Giả danh công an / ngân hàng", fake_job: "Việc nhẹ, lương cao", phishing: "Đường dẫn giả mạo", fake_gift: "Nhận quà / trúng thưởng", investment: "Đầu tư / sinh lời", other: "Hình thức khác" };
    function rnd(n) { var a = new Uint8Array(n); crypto.getRandomValues(a); var s = ""; for (var i = 0; i < n; i++) s += ALPHA[a[i] % 32]; return s; }
    function normCode(v) { var c = String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); if (c.indexOf("LCS") === 0) c = c.slice(3); return /^[A-HJ-NP-Z2-9]{12}$/.test(c) ? "LCS-" + c.slice(0, 4) + "-" + c.slice(4, 8) + "-" + c.slice(8) : null; }
    async function sha(t) { needCrypto(); var b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))); var h = ""; for (var i = 0; i < b.length; i++) h += ("0" + b[i].toString(16)).slice(-2); return h; }
    function rlist() { var a = read(RK, []); return Array.isArray(a) ? a.filter(function (r) { return r && typeof r.id === "string" && STATUS[r.status] && Array.isArray(r.events); }) : []; }
    function pubR(r) {
        var last = r.events.slice().reverse().find(function (e) { return e.to_status === r.status; });
        return {
            reference: r.reference, status: r.status, category: r.category, indicator_type: r.indicator_type, created_at: r.created_at, updated_at: r.updated_at,
            reason: r.status === "REJECTED" && last ? last.reason : null, indicator: r.indicator, description: r.description, ward: r.ward || "", has_evidence: !!r.has_evidence, steps: r.events.map(function (e) { return { status: e.to_status, at: e.created_at, note: e.reason || null }; })
        };
    }
    var reports = Object.freeze({
        STATUS: STATUS, CATS: CATS, normCode: normCode,
        submit: async function (p) {
            await readyP;
            if (SERVER) return call("POST", "reports", { category: p.category, indicator_type: p.indicator_type, indicator: p.indicator, description: p.description, ward: p.ward, consent: p.consent === true, evidence: p.evidence && p.evidence.base64 ? { mime: p.evidence.mime, base64: p.evidence.base64 } : null });
            var now = new Date(), iso = now.toISOString(), code = normCode(rnd(12)), list = rlist(), me = session();
            var dup = list.some(function (x) { return String(x.indicator || "").toLowerCase() === String(p.indicator).toLowerCase(); });
            var r = {
                id: "f02-" + Date.now().toString(36) + "-" + rnd(4).toLowerCase(), reference: code, code_hash: await sha(code), owner: me ? me.username : null,
                category: p.category, indicator_type: p.indicator_type, indicator: p.indicator, description: p.description, ward: p.ward, province: "Đồng Nai", status: "PENDING_VERIFICATION", possible_duplicate: dup, created_at: iso, updated_at: iso, has_evidence: false, events: []
            };
            list.unshift(r);
            if (!write(RK, list.slice(0, 300))) throw new Error("Trình duyệt đang chặn lưu dữ liệu nên chưa lưu được báo cáo.");
            return { reference: r.reference, code: code, status: r.status, possible_duplicate: dup, owner: r.owner };
        },
        lookup: async function (codeIn) {
            await readyP;
            var code = normCode(codeIn); if (!code) throw new Error("Mã tra cứu gồm 12 ký tự sau chữ LCS, ví dụ LCS-AB2C-D3EF-GH4K.");
            if (SERVER) return (await call("POST", "lookup", { code: code })).report;
            var h = await sha(code), r = rlist().find(function (x) { return x.code_hash === h; });
            if (!r) throw new Error("Không tìm thấy báo cáo với mã này trên trình duyệt này. Kiểm tra lại từng ký tự.");
            return pubR(r);
        },
        mine: async function () {
            await readyP; var me = session(); if (!me) return [];
            if (SERVER) return (await call("GET", "myreports")).reports;
            return rlist().filter(function (x) { return x.owner === me.username; }).map(pubR);
        },
        reviewList: async function () {
            await readyP;
            if (SERVER) return (await call("GET", "review/reports")).reports;
            return rlist().map(function (r) { var x = Object.assign({}, r); delete x.code_hash; x.has_account = !!x.owner; x.reporter = x.owner ? { username: x.owner, name: (read(KA, {})[x.owner] || {}).name || x.owner } : null; delete x.owner; return x; });
        },
        decide: async function (id, b) {
            await readyP;
            if (SERVER) return (await call("POST", "review/decision", { id: id, target: b.target, reason: b.reason, evidence_basis: b.evidence_basis, evidence_checked: !!b.evidence_checked, expected_updated_at: b.expected_updated_at })).report;
            var list = rlist(), r = list.find(function (x) { return x.id === id; }); if (!r) throw new Error("Không tìm thấy hồ sơ.");
            var okMove = (r.status === "PENDING_VERIFICATION" && b.target === "UNDER_REVIEW") || (r.status === "UNDER_REVIEW" && (b.target === "VERIFIED" || b.target === "INSUFFICIENT_EVIDENCE")) || ((r.status === "PENDING_VERIFICATION" || r.status === "UNDER_REVIEW") && b.target === "REJECTED");
            if (!okMove) throw new Error("Không cho phép chuyển trạng thái này.");
            if (String(b.reason || "").trim().length < 10) throw new Error("Lý do từ 10–500 ký tự.");
            var t = new Date().toISOString(), me = session();
            r.events.push({ actor: me ? me.username : "reviewer-demo", from_status: r.status, to_status: b.target, reason: b.reason, evidence_basis: b.evidence_basis || "", created_at: t });
            r.status = b.target; r.updated_at = t;
            if (!write(RK, list)) throw new Error("Trình duyệt đang chặn lưu dữ liệu.");
            var x = Object.assign({}, r); delete x.code_hash; x.has_account = !!x.owner; x.reporter = x.owner ? { username: x.owner, name: (read(KA, {})[x.owner] || {}).name || x.owner } : null; delete x.owner; return x;
        }
    });
    function mode() { return SERVER ? "server" : "local"; }
    function chip() {
        var s = session();
        document.querySelectorAll("[data-lcs-acct]").forEach(function (a) {
            var t = a.querySelector(".lcs-acct-t");
            if (t) t.textContent = s ? s.name : "Tài khoản";
            a.classList.toggle("in", !!s);
            a.setAttribute("aria-label", s ? "Tài khoản: " + s.name + " (" + (ROLE[s.role] || "") + ")" : "Đăng nhập hoặc tạo tài khoản");
            a.title = s ? s.name + " · " + (ROLE[s.role] || "") : "Tài khoản: đăng nhập hoặc tạo mới";
        });
    }
    function changed() {
        var s = session();
        syncNavCache(s);
        chip();
        try { window.dispatchEvent(new CustomEvent("lcs:auth", { detail: s })); } catch (e) { }
    }
    window.addEventListener("storage", function (e) { if (!SERVER && (e.key === KS || e.key === KA)) changed(); });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chip); else chip();
    var readyP = SERVER ? probe() : Promise.resolve();
    window.LCS = Object.freeze({ session: session, login: login, register: register, logout: logout, contacts: contacts, saveContacts: saveContacts, mode: mode, reports: reports, ROLE: ROLE, SEED: SEED, DEMO_PW: DEMO_PW });
})();