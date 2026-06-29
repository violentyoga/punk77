/*
 * visual-override.js – Punk77 for Publii
 * Lightweight overrides for Publii's live preview.
 */
var generateOverride = function (params) {
    params = params || {};
    var out = '';

    if (params.fontSize && params.fontSize !== '1') {
        out += ':root { --font-size: ' + params.fontSize + 'rem; }\n';
    }
    if (params.contentWidth && params.contentWidth !== '650px') {
        out += ':root { --content-width: ' + params.contentWidth + '; }\n';
    }
    return out;
};
module.exports = generateOverride;
