/* Lá Chắn Số · Tự đối chiếu lại tài khoản & mật khẩu với CSDL khi máy chủ khởi động lại */
(function () {
    var ENABLED_KEY = "lcs_remember_enabled";
    var PAYLOAD_KEY = "lcs_remember_blob";
    var CRYPTO_KEY_ID = "lcs_remember_gcm_key";

    function isEnabled() {
        return localStorage.getItem(ENABLED_KEY) === "1";
    }

    function clearStoredCreds() {
        localStorage.removeItem(PAYLOAD_KEY);
    }

    async function getOrCreateAesKey() {
        if (!window.crypto || !window.crypto.subtle) return null;
        var existing = localStorage.getItem(CRYPTO_KEY_ID);
        if (existing) {
            try {
                var raw = Uint8Array.from(atob(existing), function (c) { return c.charCodeAt(0); });
                return await crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
            } catch (e) { }
        }
        var key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
        var exported = new Uint8Array(await crypto.subtle.exportKey("raw", key));
        var b64 = btoa(String.fromCharCode.apply(null, exported));
        localStorage.setItem(CRYPTO_KEY_ID, b64);
        return key;
    }

    async function saveCredentials(username, password) {
        if (!isEnabled()) return;
        var u = String(username || "").trim().toLowerCase();
        var p = String(password || "");
        if (!u || !p) return;

        var key = await getOrCreateAesKey();
        if (!key) {
            localStorage.setItem(PAYLOAD_KEY, JSON.stringify({ plainFallback: btoa(unescape(encodeURIComponent(JSON.stringify({ u: u, p: p })))) }));
            return;
        }

        var iv = crypto.getRandomValues(new Uint8Array(12));
        var enc = new TextEncoder().encode(JSON.stringify({ u: u, p: p }));
        var cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, enc));
        localStorage.setItem(PAYLOAD_KEY, JSON.stringify({
            iv: btoa(String.fromCharCode.apply(null, iv)),
            data: btoa(String.fromCharCode.apply(null, cipher))
        }));
    }

    async function loadCredentials() {
        if (!isEnabled()) return null;
        var rawStr = localStorage.getItem(PAYLOAD_KEY);
        if (!rawStr) return null;
        try {
            var box = JSON.parse(rawStr);
            if (box.plainFallback) {
                return JSON.parse(decodeURIComponent(escape(atob(box.plainFallback))));
            }
            var key = await getOrCreateAesKey();
            if (!key || !box.iv || !box.data) return null;
            var iv = Uint8Array.from(atob(box.iv), function (c) { return c.charCodeAt(0); });
            var cipher = Uint8Array.from(atob(box.data), function (c) { return c.charCodeAt(0); });
            var plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, cipher);
            return JSON.parse(new TextDecoder().decode(plain));
        } catch (e) {
            clearStoredCreds();
            return null;
        }
    }

    async function verifyAgainstDb(creds) {
        if (!creds || !creds.u || !creds.p) return null;
        var res = await fetch("/api/lcs/login", {
            method: "POST",
            credentials: "same-origin",
            cache: "no-store",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: creds.u, password: creds.p })
        });
        if (res.status === 401) {
            clearStoredCreds();
            return null;
        }
        if (!res.ok) return null;
        return await res.json();
    }

    async function setEnabled(enabled) {
        localStorage.setItem(ENABLED_KEY, enabled ? "1" : "0");
        if (!enabled) {
            clearStoredCreds();
            return;
        }
        // Nếu người dùng đang có phiên đăng nhập hiện tại và bật toggle ngay trong Cài đặt
        if (window.LCS && typeof LCS.session === "function") {
            var cur = LCS.session();
            if (cur && cur.username) {
                var pwInput = document.getElementById("password");
                if (pwInput && pwInput.value) {
                    await saveCredentials(cur.username, pwInput.value);
                }
            }
        }
    }

    var restoringPromise = null;
    async function restoreIfNeeded() {
        if (!isEnabled()) return null;
        if (restoringPromise) return restoringPromise;
        restoringPromise = (async function () {
            try {
                var sRes = await fetch("/api/lcs/session", { credentials: "same-origin", cache: "no-store" });
                if (!sRes.ok) return null;
                var sJson = await sRes.json();
                if (sJson && sJson.user) return sJson;

                var creds = await loadCredentials();
                if (!creds) return null;
                var loginJson = await verifyAgainstDb(creds);
                if (loginJson && loginJson.user) {
                    window.dispatchEvent(new CustomEvent("lcs:auth", { detail: { user: loginJson.user, restored: true } }));
                    return loginJson;
                }
                return null;
            } finally {
                restoringPromise = null;
            }
        })();
        return restoringPromise;
    }

    window.LCSRemember = {
        isEnabled: isEnabled,
        setEnabled: setEnabled,
        saveCredentials: saveCredentials,
        clearStoredCreds: clearStoredCreds,
        restoreIfNeeded: restoreIfNeeded
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { restoreIfNeeded(); });
    } else {
        restoreIfNeeded();
    }
})();