(function () {
    "use strict";
    var fontInitialized = false;
    var NAV_ITEMS = [
        ["index.html", "Trang chủ", '<path d="m3 11 9-8 9 8v10H3V11Zm6 10v-7h6v7"/>'],
        ["quick-check.html", "Kiểm tra", '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],
        ["report.html", "Báo cáo", '<path d="M4 22V4m0 1c4-3 8 3 12 0 2-1 3-1 4-1v12c-4-2-8 2-12-1-1-.5-3-1-4 0"/>'],
        ["ask-family.html", "Người thân", '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14c2.2.7 3.5 2.8 3.5 6"/>'],
        ["study.html", "Học tập", '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h14"/>'],
        ["settings.html", "Cài đặt", '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>']
    ];
    var MOBILE_TAB_ITEMS = [
        ["index.html", "Trang chủ", '<path d="m3 11 9-8 9 8v10H3V11Zm6 10v-7h6v7"/>'],
        ["quick-check.html", "Kiểm tra", '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'],
        ["report.html", "Báo cáo", '<path d="M4 22V4m0 1c4-3 8 3 12 0 2-1 3-1 4-1v12c-4-2-8 2-12-1-1-.5-3-1-4 0"/>'],
        ["study.html", "Học tập", '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h14"/>'],
        ["me.html", "Tôi", '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>']
    ];

    var ROLE_ICONS = {
        mod: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
        stat: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
    };

    var AUTH_CACHE_KEY = "lcs_nav_auth_v1";
    var lastRole = undefined;
    var lastName = undefined;

    function readAuthSnapshot() {
        var keys = [AUTH_CACHE_KEY, "lcs_srv_user"];
        for (var i = 0; i < keys.length; i++) {
            try {
                var raw = sessionStorage.getItem(keys[i]);
                if (!raw) continue;
                var obj = JSON.parse(raw);
                var u = obj && obj.user ? obj.user : obj;
                if (u && (u.name || u.role)) {
                    return { name: u.name || "", role: u.role || null };
                }
            } catch (e) { }
        }

        try {
            var s = window.LCS && typeof window.LCS.session === "function" ? window.LCS.session() : null;
            if (s && (s.name || s.role)) {
                return { name: s.name || "", role: s.role || null };
            }
        } catch (e) { }

        return { name: "", role: null };
    }

    function writeAuthSnapshot(auth) {
        try {
            if (auth && (auth.name || auth.role)) {
                sessionStorage.setItem(AUTH_CACHE_KEY, JSON.stringify({
                    name: auth.name || "",
                    role: auth.role || null
                }));
            } else {
                sessionStorage.removeItem(AUTH_CACHE_KEY);
            }
        } catch (e) { }
    }

    function currentPage() {
        var p = (location.pathname.split("/").pop() || "index.html").toLowerCase();
        return p === "index_2.html" ? "index.html" : p;
    }

    function buildHeader(cur) {
        var links = NAV_ITEMS.map(function (it) {
            var active = it[0] === cur ? ' aria-current="page"' : "";
            return '<a href="' + it[0] + '"' + active + ">" + it[1] + "</a>";
        }).join("");

        return (
            '<div class="lcs-hdr" role="banner"><div class="lcs-hdr-in">' +
            '<a href="index.html" class="lcs-logo" aria-label="Lá Chắn Số - về trang chủ">' +
            '<span class="lcs-mark"><img class="lcs-emblem" src="assets/icons/logo.png" alt="" width="400" height="206" decoding="async"></span>' +
            '<span class="lcs-brand">LÁ CHẮN <span>SỐ</span><small>Vì một không gian mạng an toàn</small></span>' +
            "</a>" +
            '<nav class="lcs-nav" aria-label="Chức năng">' + links + "</nav>" +
            '<span class="lcs-right">' +
            '<a class="lcs-home" href="index.html" aria-label="Trang chủ">' +
            '<svg class="lcs-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v10H3V11Zm6 10v-7h6v7"/></svg>Trang chủ' +
            "</a>" +
            '<a class="lcs-acct" href="account.html" data-lcs-acct' + (cur === "account.html" ? ' aria-current="page"' : "") + '>' +
            '<svg class="lcs-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>' +
            '<span class="lcs-acct-t">Tài khoản</span>' +
            "</a>" +
            "</span>" +
            "</div></div>"
        );
    }

    function buildTabbar(cur) {
        var activeCur = (cur === "account.html" || cur === "settings.html") ? "me.html" : cur;
        var tabs = MOBILE_TAB_ITEMS.map(function (it) {
            var active = it[0] === activeCur ? ' aria-current="page"' : "";
            var pathHtml = it[2].indexOf("<") === 0 ? it[2] : '<path d="' + it[2] + '"/>';
            return (
                '<a href="' + it[0] + '"' + active + ">" +
                '<span class="t-ic"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + pathHtml + "</svg></span>" +
                "<span>" + it[1] + "</span>" +
                "</a>"
            );
        }).join("");

        return '<nav class="lcs-tabbar" aria-label="Điều hướng chính">' + tabs + "</nav>";
    }

    function initFontSize() {
        var fontApi = window.__lcsFont || { L: [0.9, 1, 1.15, 1.3], i: 1 };

        function syncUi() {
            var scale = fontApi.L[fontApi.i];
            var w = window.innerWidth / scale;
            document.documentElement.classList.toggle("lcs-compact", w < 1140 && window.innerWidth >= 851);
            document.documentElement.classList.toggle("lcs-narrow", w < 560);
        }

        if (!fontInitialized) {
            fontInitialized = true;
            window.addEventListener("lcs:fontchange", syncUi);
            window.addEventListener("storage", function (e) {
                if (e.key === "lcs_font_scale") {
                    var k = fontApi.L.indexOf(parseFloat(e.newValue));
                    var targetIdx = k >= 0 ? k : 1;
                    if (typeof fontApi.setIndex === "function") {
                        fontApi.setIndex(targetIdx, false);
                    } else {
                        fontApi.i = targetIdx;
                        syncUi();
                    }
                }
            });
            window.addEventListener("resize", function () {
                if (typeof fontApi.setIndex === "function") {
                    fontApi.setIndex(fontApi.i, false);
                } else {
                    syncUi();
                }
            });
        }
        syncUi();
    }

    function syncAccountLabel(auth) {
        var snap = auth || readAuthSnapshot();
        var nextName = snap && snap.name ? snap.name : "Tài khoản";
        var isSignedIn = !!(snap && snap.name);
        if (nextName === lastName) return;
        lastName = nextName;

        document.querySelectorAll("[data-lcs-acct]").forEach(function (a) {
            var t = a.querySelector(".lcs-acct-t");
            if (t) t.textContent = nextName;
            a.classList.toggle("in", isSignedIn);
        });
    }

    function roleItems(role) {
        var list = [];
        if (role === "reviewer") list.push(["moderation.html", "Kiểm duyệt", "mod"]);
        if (role === "reviewer" || role === "volunteer") list.push(["volunteer-dashboard.html", "Thống kê", "stat"]);
        return list;
    }

    function syncHomeRoleSection(role) {
        var topDesktop = document.getElementById("top-role-section");
        var topMobile = document.getElementById("mobile-top-role-section");
        var hasSpecialRole = (role === "reviewer" || role === "volunteer");

        if (topDesktop) topDesktop.hidden = !hasSpecialRole;
        if (topMobile) topMobile.hidden = !hasSpecialRole;

        if (!hasSpecialRole) return;

        document.querySelectorAll("[data-only-role]").forEach(function (card) {
            var allowed = card.getAttribute("data-only-role").split(",");
            card.style.display = allowed.indexOf(role) !== -1 ? "" : "none";
        });
    }

    function applyRoleNav(role) {
        var nextRole = role || null;
        if (nextRole === lastRole) return;
        lastRole = nextRole;

        var cur = currentPage();
        document.querySelectorAll("[data-lcs-role]").forEach(function (el) { el.remove(); });
        var tb = document.querySelector(".lcs-tabbar");
        if (tb) tb.classList.remove("has-role");

        syncHomeRoleSection(nextRole);

        var list = roleItems(nextRole);
        if (!list.length) return;

        var nav = document.querySelector(".lcs-nav");
        if (nav) {
            list.forEach(function (it) {
                var a = document.createElement("a");
                a.href = it[0];
                a.textContent = it[1];
                a.setAttribute("data-lcs-role", "");
                a.className = "lcs-role-link";
                if (cur === it[0]) a.setAttribute("aria-current", "page");
                nav.appendChild(a);
            });
        }
    }

    function mount() {
        var cur = currentPage();
        var slot = document.querySelector("[data-lcs-header-slot]");
        if (slot && !slot.querySelector(".lcs-hdr")) {
            slot.outerHTML = buildHeader(cur);
        } else if (!document.querySelector(".lcs-hdr")) {
            var shell = document.querySelector(".site-shell") || document.body;
            shell.insertAdjacentHTML("afterbegin", buildHeader(cur));
        }

        if (!document.querySelector(".lcs-tabbar")) {
            document.body.insertAdjacentHTML("beforeend", buildTabbar(cur));
        }

        initFontSize();
        var initialSnap = readAuthSnapshot();
        syncAccountLabel(initialSnap);
        applyRoleNav(initialSnap.role);
    }

    function syncRole() {
        var snap = readAuthSnapshot();
        syncAccountLabel(snap);
        applyRoleNav(snap.role);

        if (/^https?:$/.test(location.protocol)) {
            fetch("/api/lcs/session", { credentials: "same-origin", cache: "no-store" })
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(async function (d) {
                    if (!d || d.mode !== "server") return;
                    if (d.user) {
                        writeAuthSnapshot(d.user);
                        syncAccountLabel(d.user);
                        applyRoleNav(d.user.role);
                        return;
                    }
                    if (window.LCSRemember && typeof window.LCSRemember.restoreIfNeeded === "function" && window.LCSRemember.isEnabled()) {
                        var restored = await window.LCSRemember.restoreIfNeeded();
                        if (restored && restored.user) {
                            writeAuthSnapshot(restored.user);
                            syncAccountLabel(restored.user);
                            applyRoleNav(restored.user.role);
                            return;
                        }
                    }
                    writeAuthSnapshot(null);
                    syncAccountLabel(null);
                    applyRoleNav(null);
                })
                .catch(function () { });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { mount(); syncRole(); });
    } else {
        mount();
        syncRole();
    }

    window.addEventListener("lcs:auth", function (e) {
        var rawDetail = e && e.detail ? e.detail : null;
        var authObj = rawDetail && rawDetail.user ? rawDetail.user : rawDetail;
        writeAuthSnapshot(authObj);
        syncAccountLabel(authObj);
        applyRoleNav(authObj ? authObj.role : null);
    });
})();