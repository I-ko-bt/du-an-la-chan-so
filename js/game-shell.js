(function () {
    window._lcsFont?.setIndex(window._lcsFont.i, false);
    var o = document.getElementById("lcsRotate");
    if (!o) return;
    var touch = matchMedia("(hover:none) and (pointer:coarse)").matches;
    var k = "lcs_game_portrait_ok";

    function syncRotateVisibility() {
        var inGame = document.body.classList.contains("world-active");
        var dismissed = false;
        try { dismissed = !!sessionStorage.getItem(k); } catch (e) { }
        o.hidden = !inGame || !touch || dismissed;
    }

    syncRotateVisibility();
    new MutationObserver(syncRotateVisibility).observe(document.body, {
        attributes: true,
        attributeFilter: ["class"]
    });
    window.addEventListener("resize", syncRotateVisibility);
    window.addEventListener("orientationchange", syncRotateVisibility);
})();

window._lcsReplayTut = function () {
    try { if (window.World && !window.World.isEnabled()) window.World.enable(); } catch (e) { }
    var j = document.querySelector('#nav [data-action="world3d"]');
    if (j) j.click();
    var n = 0, t = setInterval(function () {
        n++;
        if (window._lcsTutStart) { window._lcsTutStart(); clearInterval(t); }
        else if (n > 40) clearInterval(t);
    }, 150);
};