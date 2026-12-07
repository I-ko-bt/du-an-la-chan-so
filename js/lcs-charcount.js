/* LCS-CHARCOUNT: mọi ô nhập có giới hạn ký tự đều hiện "đã nhập/tối đa ký tự · tối thiểu N" ngay dưới ô; ô data-digits chỉ nhận chữ số */
(() => {
    "use strict";

    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

    // Tối thiểu (và tối đa nếu ô chưa có maxlength) theo từng ô; "trang:id" ưu tiên hơn "id"
    const CFG = {
        "description": { min: 20, note: "Chỉ cần 1–3 câu ngắn gọn" },
        "indicator": { min: 3 },
        "ward": {},
        "quick-check.html:value": { min: 3 },
        "message": { min: 10 },
        "draft": { min: 5 },
        "reason": { min: 10 },
        "basis": { min: 10, note: "bắt buộc khi chọn Đã xác minh" },
        "name": { min: 2, max: 50 },
        "trusted-contacts.html:name": { min: 1, max: 50 },
        "contactName": { min: 1 },
        "username": { min: 4, max: 30 },
        "password": { min: 8, max: 72 },
        "confirm": { min: 8, max: 72 },
        "fg-pw": { min: 8, max: 72 },
        "fg-pw2": { min: 8, max: 72 },
        "pw-new": { min: 8, max: 72 },
        "pw-new2": { min: 8, max: 72 },
        "pw-cur": { max: 72 },
        "account.html:password": { min: 8, max: 72 },
        "cert-name": { min: 1 }
    };

    // Mã tra cứu và ô tìm kiếm: không cần bộ đếm
    const SKIP = { "track-code": 1, "search": 1 };

    const fmt = (n) => Number(n).toLocaleString("vi-VN");
    const cfgOf = (el) => CFG[`${page}:${el.id}`] || CFG[el.id] || null;

    // Ô chỉ nhận chữ số: data-digits="phone" (đổi +84 thành 0) hoặc data-digits="number"
    function digitsOnly(el) {
        const raw = el.value;
        let v = raw.trim();
        const max = Number(el.getAttribute("maxlength")) || 0;

        if (el.dataset.digits === "phone" && /^\+\s*8?$/.test(v)) return; // đang gõ dở "+84"
        if (el.dataset.digits === "phone" && /^\+\s*84/.test(v)) {
            v = "0" + v.replace(/^\+\s*84/, "");
        }

        v = v.replace(/\D/g, "");
        if (max) v = v.slice(0, max);

        if (v !== raw) {
            el.value = v;
            try {
                el.setSelectionRange(v.length, v.length);
            } catch {
                // Bỏ qua nếu input không hỗ trợ setSelectionRange
            }
        }
    }

    function eligible(el) {
        if (el.dataset.nocount !== undefined || el.readOnly || (el.disabled && el.type === "hidden")) {
            return false;
        }
        if (el.tagName === "INPUT" && !/^(text|password|tel|email|url|)$/.test(el.getAttribute("type") || "")) {
            return false;
        }
        if (SKIP[el.id] || el.type === "search") return false;

        const c = cfgOf(el);
        if (c && c.max && !el.hasAttribute("maxlength")) {
            el.setAttribute("maxlength", c.max);
        }

        const max = Number(el.getAttribute("maxlength"));
        if (!max || max <= 8) return false; // ô mã OTP 6 số: cố định độ dài, không cần đếm
        return true;
    }

    function update(el) {
        const cc = el._lcsCC;
        if (!cc) return;

        const c = cfgOf(el) || {};
        const ds = el.dataset;
        const max = Number(el.getAttribute("maxlength"));
        const n = el.value.length;
        const min = ds.ccMin !== undefined
            ? Number(ds.ccMin)
            : (c.min || Number(el.getAttribute("minlength")) || 0);
        const note = ds.ccNote !== undefined ? ds.ccNote : c.note;
        const unit = ds.ccUnit || (ds.digits ? "chữ số" : "ký tự");

        let text = `${fmt(n)}/${fmt(max)} ${unit}`;
        if (min) {
            text += min === max ? ` · cần đủ ${fmt(min)} số` : ` · tối thiểu ${fmt(min)}`;
        }
        if (note) {
            text += ` · ${note}`;
        }

        if (cc.textContent !== text) cc.textContent = text;
        cc.classList.toggle("lcs-cc-full", n >= max);
        cc.classList.toggle("lcs-cc-low", Boolean(min) && n > 0 && n < min);
    }

    function attach(el) {
        if (el._lcsCC && el._lcsCC.isConnected && el._lcsCC.previousElementSibling === el) {
            update(el);
            return;
        }
        if (!eligible(el)) return;

        const cc = document.createElement("small");
        cc.className = "lcs-cc";
        cc.setAttribute("aria-live", "polite");

        if (el.id) {
            cc.id = `${el.id}-cc`;
            const desc = el.getAttribute("aria-describedby") || "";
            if (!desc.split(/\s+/).includes(cc.id)) {
                el.setAttribute("aria-describedby", `${desc} ${cc.id}`.trim());
            }
        }

        el.insertAdjacentElement("afterend", cc);
        el._lcsCC = cc;
        update(el);
    }

    function scan() {
        document
            .querySelectorAll("input[maxlength], textarea[maxlength], input[id], textarea[id]")
            .forEach(attach);
    }

    let queued = false;
    function queue() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            scan();
        });
    }

    document.addEventListener("input", (e) => {
        const el = e.target;
        if (!el) return;
        if (el.dataset && el.dataset.digits !== undefined) digitsOnly(el);
        if (el._lcsCC) update(el);
    }, true);

    document.addEventListener("beforeinput", (e) => {
        const el = e.target;
        if (
            el &&
            el.dataset &&
            el.dataset.digits !== undefined &&
            e.inputType === "insertText" &&
            e.data &&
            /\D/.test(e.data) &&
            !(el.dataset.digits === "phone" && e.data === "+" && !el.value)
        ) {
            e.preventDefault();
        }
    }, true);

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", scan);
    } else {
        scan();
    }

    new MutationObserver(queue).observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();