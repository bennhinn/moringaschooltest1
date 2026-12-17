/* Interactive portfolio terminal.
   Auto-types `whoami` on load, then accepts real commands.
   All output is built with textContent / DOM nodes (no innerHTML),
   so nothing the visitor types can inject markup. */
(function () {
    'use strict';

    var term = document.getElementById('terminal');
    var body = document.getElementById('term-body');
    var inputRow = document.getElementById('term-input');
    var field = document.getElementById('term-field');
    if (!term || !body || !field) return;

    var PROMPT = 'guest@portfolio:~$';
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var history = [];
    var histIndex = 0;
    var busy = true;

    /* ---------- tiny DOM helpers ---------- */
    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }
    function scrollDown() { body.scrollTop = body.scrollHeight; }
    function add(node) { body.appendChild(node); scrollDown(); return node; }
    function out(text, cls) { return add(el('div', 't-out' + (cls ? ' ' + cls : ''), text)); }
    function row(label, value) {
        var d = el('div', 't-out t-row');
        d.appendChild(el('span', 't-key', label));
        d.appendChild(el('span', 't-val', value));
        return add(d);
    }
    function linkLine(prefix, text, href, suffix) {
        var d = el('div', 't-out');
        if (prefix) d.appendChild(document.createTextNode(prefix));
        var a = el('a', 't-link', text);
        a.href = href;
        d.appendChild(a);
        if (suffix) d.appendChild(document.createTextNode(suffix));
        return add(d);
    }
    function echoCommand(cmd) {
        var d = el('div', 't-line');
        d.appendChild(el('span', 't-prompt', PROMPT));
        d.appendChild(document.createTextNode(' ' + cmd));
        add(d);
    }
    function blank() { add(el('div', 't-out', ' ')); }

    /* ---------- commands ---------- */
    var commands = {
        help: function () {
            out('Available commands:');
            [
                ['whoami', 'who am I'],
                ['about', 'a short introduction'],
                ['skills', 'what I work with'],
                ['devops', 'how I think about shipping'],
                ['pipeline', 'run a CI/CD pipeline'],
                ['projects', 'what I am building now'],
                ['interests', 'what I am into'],
                ['hobbies', 'what I do for fun'],
                ['goals', 'my top 3 goals'],
                ['contact', 'get in touch'],
                ['open <page>', 'go to about, contact or home'],
                ['ls, pwd, date, echo', 'the usual suspects'],
                ['history, clear', 'tidy up']
            ].forEach(function (r) { row(r[0], r[1]); });
        },
        whoami: function () {
            add(el('div', 't-name', 'Bennhinn Mwangi'));
            out('Developer building practical, scalable systems.');
            blank();
            row('role', 'Developer \u00b7 DevOps enthusiast');
            row('building', 'ERP system for Gertrudes Children’s Hospital');
            row('learning', 'Frontend, UI/UX, modern frameworks');
            row('into', 'Networking · DevOps · Cybersecurity');
            linkLine('', 'Say hello →', 'contact.html', '');
            blank();
            out('Type “help” to see what else you can run.', 't-dim');
        },
        about: function () {
            out('I’m a developer interested in building practical, scalable systems and exploring modern tech stacks. I’m growing my frontend skills and want to collaborate on networking, DevOps and cybersecurity projects.');
            linkLine('Full story: ', 'about.html', 'about.html', '');
        },
        skills: function () {
            row('ERP systems & integration', 'current project work');
            row('Frontend & UI/UX', 'actively developing');
            row('Networking, DevOps, security', 'interest & collaboration');
        },
        devops: function () {
            out('DevOps is the loop that connects writing code to running it reliably.');
            blank();
            ['plan', 'code', 'build', 'test', 'deploy', 'monitor'].forEach(function (s) { out('\u2022 ' + s); });
            blank();
            out('Try \u201cpipeline\u201d to watch one run.', 't-dim');
        },
        pipeline: function () {
            var stages = [
                ['plan', 'scoped and tracked'],
                ['code', 'committed to git'],
                ['build', 'packaged'],
                ['test', 'all checks passed'],
                ['deploy', 'released'],
                ['monitor', 'healthy']
            ];
            return stages.reduce(function (p, s, i) {
                return p.then(function () {
                    var d = out('\u25cc ' + s[0] + ' \u2026 running');
                    return sleep(reduceMotion ? 0 : 650).then(function () {
                        d.textContent = '\u2714 ' + s[0].padEnd(8) + s[1];
                        d.classList.add('t-ok');
                    });
                });
            }, Promise.resolve()).then(function () {
                blank();
                out('pipeline finished: every stage passed.', 't-ok');
            });
        },
        projects: function () {
            out('ERP system for Gertrudes Children’s Hospital');
            out('Connecting and streamlining workflows across departments.', 't-dim');
        },
        interests: function () {
            ['Networking', 'DevOps', 'Cybersecurity', 'UI/UX'].forEach(function (t) { out('• ' + t); });
        },
        hobbies: function () {
            out('• Listening to music and exploring audio technology, including the JUCE framework');
            out('• Exploring modern technology and developer tools');
            out('• Building practical systems and projects');
        },
        goals: function () {
            out('1. Build reliable, scalable systems with real-world impact');
            out('2. Keep improving my frontend skills, including UI/UX and modern frameworks');
            out('3. Collaborate on meaningful networking, DevOps and cybersecurity projects');
        },
        contact: function () {
            linkLine('Best way to reach me: ', 'contact.html', 'contact.html', '');
        },
        open: function (args) {
            var pages = { home: 'index.html', about: 'about.html', contact: 'contact.html' };
            var target = (args[0] || '').replace(/\.html$/, '').toLowerCase();
            if (!pages[target]) { out('usage: open <home|about|contact>'); return; }
            out('Opening ' + pages[target] + '…');
            setTimeout(function () { window.location.href = pages[target]; }, 400);
        },
        ls: function () { out('about.html  contact.html  index.html  images/'); },
        pwd: function () { out('/home/guest/portfolio'); },
        date: function () { out(new Date().toString()); },
        echo: function (args) { out(args.join(' ')); },
        history: function () {
            if (!history.length) { out('no history yet'); return; }
            history.forEach(function (h, i) { out((i + 1) + '  ' + h); });
        },
        clear: function () { body.textContent = ''; },
        sudo: function () { out('guest is not in the sudoers file. This incident will not be reported.'); },
        exit: function () { out('There is no escape. Try “contact” instead.'); }
    };
    var names = Object.keys(commands);

    function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    function run(raw) {
        var line = raw.trim();
        echoCommand(raw);
        if (!line) return;
        history.push(line);
        histIndex = history.length;
        var parts = line.split(/\s+/);
        var name = parts[0].toLowerCase();
        if (Object.prototype.hasOwnProperty.call(commands, name)) {
            var result = commands[name](parts.slice(1));
            if (result && typeof result.then === 'function') {
                busy = true;
                result.then(function () { busy = false; });
            }
        } else {
            out(name + ': command not found. Type “help”.', 't-err');
        }
    }

    /* ---------- keyboard ---------- */
    field.addEventListener('keydown', function (e) {
        if (busy) { e.preventDefault(); return; }
        if (e.key === 'Enter') {
            var v = field.value;
            field.value = '';
            run(v);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (histIndex > 0) field.value = history[--histIndex];
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            histIndex = Math.min(histIndex + 1, history.length);
            field.value = history[histIndex] || '';
        } else if (e.key === 'Tab') {
            e.preventDefault();
            var typed = field.value.toLowerCase();
            if (!typed || typed.indexOf(' ') !== -1) return;
            var matches = names.filter(function (n) { return n.indexOf(typed) === 0; });
            if (matches.length === 1) field.value = matches[0];
        } else if (e.key === 'l' && e.ctrlKey) {
            e.preventDefault();
            commands.clear();
        }
    });
    term.addEventListener('click', function (e) {
        if (e.target.closest('a') || busy) return;
        if (window.getSelection().toString()) return;
        field.focus({ preventScroll: true });
    });

    /* ---------- intro: type "whoami" automatically ---------- */
    async function intro() {
        body.textContent = '';
        inputRow.hidden = false;
        if (reduceMotion) {
            run('whoami');
            busy = false;
            return;
        }
        field.readOnly = true;
        await sleep(700);
        var cmd = 'whoami';
        for (var i = 1; i <= cmd.length; i++) {
            field.value = cmd.slice(0, i);
            await sleep(110 + Math.random() * 70);
        }
        await sleep(450);
        field.value = '';
        echoCommand(cmd);
        await sleep(250);
        // reveal the output progressively, like a real program printing
        var real = body;
        var temp = document.createElement('div');
        body = temp;               // capture output
        commands.whoami();
        body = real;
        var nodes = Array.prototype.slice.call(temp.childNodes);
        for (var j = 0; j < nodes.length; j++) {
            body.appendChild(nodes[j]);
            scrollDown();
            await sleep(j === 0 ? 350 : 140);
        }
        field.readOnly = false;
        busy = false;
    }
    intro();
})();
