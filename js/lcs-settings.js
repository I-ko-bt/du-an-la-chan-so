(function () {
    "use strict";
    var STORAGE_KEY = "lcs_device_settings";
    var DEFAULTS = {
        largeTouch: true,
        confirmBeforeCall: true,
        saveLocalOnly: true
    };

    function readSettings() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return Object.assign({}, DEFAULTS);
            return Object.assign({}, DEFAULTS, JSON.parse(raw));
        } catch (e) {
            return Object.assign({}, DEFAULTS);
        }
    }

    function writeSettings(next) {
        var merged = Object.assign({}, DEFAULTS, next || {});
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch (e) { }
        applySettings(merged);
        window.dispatchEvent(new CustomEvent("lcs:settingschange", { detail: merged }));
        return merged;
    }

    function applySettings(cfg) {
        var s = cfg || readSettings();
        document.documentElement.classList.toggle("lcs-large-touch", !!s.largeTouch);
    }

    window.LCSSettings = {
        key: STORAGE_KEY,
        defaults: Object.assign({}, DEFAULTS),
        read: readSettings,
        write: writeSettings,
        reset: function () { return writeSettings(DEFAULTS); }
    };

    applySettings(readSettings());
})();