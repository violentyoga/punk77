/*
 * theme-variables.js – Punk77 for Publii
 *
 * Generates the :root CSS custom-property block prepended to main.css
 * at build time.
 *
 * https://getpublii.com/dev/theme-variables/
 */

var generateThemeVariables = function (params) {
    params = params || {};

    var schemes = {

        /* ── punk-light — white bg, dark text, GitHub-style syntax colours ── */
        'punk-light': {
            bg: '#ffffff', bgAlt: '#f7f7f7', bgCode: '#f6f8fa',
            text: '#1a1a1a', textMuted: '#666666', textAlt: '#444444',
            accent: '#1a1a1a', link: '#0000cc', linkHover: '#0033ff',
            linkVisited: '#551a8b', border: '#dddddd', borderStrong: '#aaaaaa',
            hr: '#dddddd', selection: '#b3d4ff', codeText: '#24292e',
            blockquoteBg: '#f9f9f9',
        },

        /* ── punk-dark — near-black bg, Dracula-inspired syntax colours ── */
        'punk-dark': {
            bg: '#0d0d0d', bgAlt: '#1a1a1a', bgCode: '#1e1e1e',
            text: '#e8e8e8', textMuted: '#888888', textAlt: '#bbbbbb',
            accent: '#ffffff', link: '#66aaff', linkHover: '#88ccff',
            linkVisited: '#bb88ff', border: '#333333', borderStrong: '#555555',
            hr: '#333333', selection: '#004488', codeText: '#f8f8f2',
            blockquoteBg: '#1a1a1a',
            /* Dracula-inspired */
        },

        /* ── cream — warm off-white, earthy syntax colours ── */
        'cream': {
            bg: '#fdf8f0', bgAlt: '#f5eedd', bgCode: '#ede3d0',
            text: '#2a2018', textMuted: '#7a6040', textAlt: '#4a3828',
            accent: '#2a2018', link: '#6b2000', linkHover: '#993300',
            linkVisited: '#44006b', border: '#d8c8a8', borderStrong: '#b09060',
            hr: '#d8c8a8', selection: '#ffd080', codeText: '#2a2018',
            blockquoteBg: '#f5eedd',
            /* warm earthy tones */
        },

        /* ── terminal-green — black bg, green phosphor syntax ── */
        'terminal-green': {
            bg: '#000000', bgAlt: '#0a0a0a', bgCode: '#0a140a',
            text: '#00dd44', textMuted: '#007722', textAlt: '#00aa33',
            accent: '#00ff55', link: '#00ffaa', linkHover: '#55ffcc',
            linkVisited: '#00cc88', border: '#003311', borderStrong: '#007733',
            hr: '#003311', selection: '#004422', codeText: '#00ff55',
            blockquoteBg: '#001108',
            /* green phosphor — different shades for readability */
        },

        /* ── newsprint — grey bg, muted ink syntax ── */
        'newsprint': {
            bg: '#e8e6e1', bgAlt: '#dddbd5', bgCode: '#d4d2cc',
            text: '#1c1c1c', textMuted: '#555555', textAlt: '#333333',
            accent: '#000000', link: '#2233aa', linkHover: '#4455cc',
            linkVisited: '#551a8b', border: '#c0bdb8', borderStrong: '#888885',
            hr: '#c0bdb8', selection: '#b0c8f0', codeText: '#1c1c1c',
            blockquoteBg: '#dddbd5',
            /* ink on newsprint — bold darks and greys */
        }
    };

    /* ─────────────────────────────────────────────────────────────────
       FONT STACKS
    ───────────────────────────────────────────────────────────────── */
    var bodyFontImports = {
        'system-serif':  '',
        'system-mono':   '',
        'system-sans':   '',
        'ibm-plex-mono': "@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,700;1,400&display=swap');",
        'inconsolata':   "@import url('https://fonts.googleapis.com/css2?family=Inconsolata:wght@400;700&display=swap');"
    };
    var bodyFontStacks = {
        'system-serif':  "Georgia, 'Times New Roman', Times, serif",
        'system-mono':   "'Courier New', Courier, monospace",
        'system-sans':   "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
        'ibm-plex-mono': "'IBM Plex Mono', 'Courier New', monospace",
        'inconsolata':   "'Inconsolata', 'Courier New', monospace"
    };
    var titleFontStacks = {
        'system-sans':   "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
        'system-serif':  "Georgia, 'Times New Roman', Times, serif",
        'system-mono':   "'Courier New', Courier, monospace",
        'ibm-plex-mono': "'IBM Plex Mono', 'Courier New', monospace"
    };

    /* ─────────────────────────────────────────────────────────────────
       RESOLVE
    ───────────────────────────────────────────────────────────────── */
    var schemeKey    = (params.colorScheme && schemes[params.colorScheme]) ? params.colorScheme : 'punk-light';
    var bodyFontKey  = (params.fontBody    && bodyFontStacks[params.fontBody])  ? params.fontBody  : 'system-serif';
    var titleFontKey = (params.fontTitle   && titleFontStacks[params.fontTitle]) ? params.fontTitle : 'system-sans';

    var s            = schemes[schemeKey];
    var bodyImport   = bodyFontImports[bodyFontKey] || '';
    var bodyFont     = bodyFontStacks[bodyFontKey];
    var titleFont    = titleFontStacks[titleFontKey];
    var fontSize     = params.fontSize     || '1';
    var contentWidth = params.contentWidth || '650px';

    /* ─────────────────────────────────────────────────────────────────
       BUILD OUTPUT
    ───────────────────────────────────────────────────────────────── */
    var out = '';
    if (bodyImport) { out += bodyImport + '\n'; }

    out += '\n:root {\n';
    out += '    /* colour scheme: ' + schemeKey + ' */\n';
    out += '    --color-bg:            ' + s.bg           + ';\n';
    out += '    --color-bg-alt:        ' + s.bgAlt        + ';\n';
    out += '    --color-bg-code:       ' + s.bgCode       + ';\n';
    out += '    --color-text:          ' + s.text         + ';\n';
    out += '    --color-text-muted:    ' + s.textMuted    + ';\n';
    out += '    --color-text-alt:      ' + s.textAlt      + ';\n';
    out += '    --color-accent:        ' + s.accent       + ';\n';
    out += '    --color-link:          ' + s.link         + ';\n';
    out += '    --color-link-hover:    ' + s.linkHover    + ';\n';
    out += '    --color-link-visited:  ' + s.linkVisited  + ';\n';
    out += '    --color-border:        ' + s.border       + ';\n';
    out += '    --color-border-strong: ' + s.borderStrong + ';\n';
    out += '    --color-hr:            ' + s.hr           + ';\n';
    out += '    --color-selection:     ' + s.selection    + ';\n';
    out += '    --color-code-text:     ' + s.codeText     + ';\n';
    out += '    --color-blockquote-bg: ' + s.blockquoteBg + ';\n';
    out += '\n';
    out += '\n';
    out += '    /* typography */\n';
    out += '    --font-body:     ' + bodyFont  + ';\n';
    out += '    --font-title:    ' + titleFont + ';\n';
    out += '    --font-mono:     ' + "'Courier New', Courier, monospace" + ';\n';
    out += '    --font-size:     ' + fontSize  + 'rem;\n';
    out += '    --line-height:   1.7;\n';
    out += '\n';
    out += '    /* layout */\n';
    out += '    --content-width: ' + contentWidth + ';\n';
    out += '}\n';

    return out;
};

module.exports = generateThemeVariables;
