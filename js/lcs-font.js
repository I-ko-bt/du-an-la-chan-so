(function () {
    "use strict";
    var LEVELS = [0.9, 1, 1.15, 1.3];
    var STORAGE_KEY = "lcs_font_scale";
    var DEFAULT_INDEX = 1;

    function readSavedIndex() {
        try {
            var val = parseFloat(localStorage.getItem(STORAGE_KEY));
            var idx = LEVELS.indexOf(val);
            return idx >= 0 ? idx : DEFAULT_INDEX;
        } catch (e) {
            return DEFAULT_INDEX;
        }
    }

    function calcBaseScale() {
        return window.innerWidth > 850
            ? Math.min(1.15, Math.max(1, window.innerWidth / 1300))
            : 1;
    }

    function applyRootZoom(index) {
        var scale = LEVELS[index];
        window._lcsFont.i = index;
        window._lcsBase = calcBaseScale();
        document.documentElement.style.zoom = scale * window._lcsBase;
        document.documentElement.dataset.lcsScale = String(scale);
    }

    window._lcsFont = {
        L: LEVELS,
        i: readSavedIndex(),
        setIndex: function (nextIndex, persist) {
            var clamped = Math.max(0, Math.min(LEVELS.length - 1, nextIndex));
            applyRootZoom(clamped);
            if (persist) {
                try {
                    localStorage.setItem(STORAGE_KEY, String(LEVELS[clamped]));
                } catch (e) { }
            }
            window.dispatchEvent(
                new CustomEvent("lcs:fontchange", {
                    detail: { index: clamped, scale: LEVELS[clamped] }
                })
            );
            return clamped;
        }
    };

    applyRootZoom(window._lcsFont.i);
})();