/* Спалах екрана при частих кліках по оку */
(function () {
    // Налаштування спалаху
    const CLICKS   = 6;
    const WITHIN   = 2200;
    const COOLDOWN = 4000;
    const HOLD     = 250;
    const FADE     = 1000;

    const eye = document.getElementById('eye');
    if (!eye) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let times = [];
    let lockedUntil = 0;

    eye.addEventListener('pointerdown', function () {
        const now = performance.now();
        if (now < lockedUntil) return;
        times = times.filter(function (t) { return now - t < WITHIN; });
        times.push(now);
        if (times.length >= CLICKS) {
            times = [];
            lockedUntil = now + COOLDOWN;
            flash();
        }
    });

    // Анімація спалаху
    function flash() {
        const f = document.createElement('div');
        f.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#ffffff;opacity:1;' +
                          'pointer-events:none;transition:opacity ' + FADE + 'ms ease-out ' + HOLD + 'ms;';
        document.body.appendChild(f);
        void f.offsetWidth;
        f.style.opacity = '0';
        setTimeout(function () { f.remove(); }, HOLD + FADE + 150);
        window.dispatchEvent(new Event('screenflash'));
    }
})();
