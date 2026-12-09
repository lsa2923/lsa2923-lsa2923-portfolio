/* theme.js: перемикач стилю Persona Mod (new / old), вибір зберігається в localStorage */
(function () {
    var KEY = 'lsa-style';
    var root = document.documentElement;

    function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

    // Клас style-old на <html> = старий стиль. Ставимо одразу, щоб сторінка не "мигала"
    root.classList.toggle('style-old', read() === 'old');

    document.addEventListener('DOMContentLoaded', function () {
        var header = document.querySelector('header');
        if (!header) return;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mod-toggle';
        btn.title = 'Persona Mod';
        btn.setAttribute('aria-label', 'Persona Mod');
        btn.setAttribute('aria-pressed', String(root.classList.contains('style-old')));

        btn.addEventListener('click', function () {
            var on = !root.classList.contains('style-old');
            root.classList.toggle('style-old', on);
            btn.setAttribute('aria-pressed', String(on));
            write(on ? 'old' : 'new');
        });

        header.appendChild(btn);
    });
})();
