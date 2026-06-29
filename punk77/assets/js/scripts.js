/*
 * scripts.js – Punk77 for Publii
 *
 * Adds # anchor links to headings inside post and page bodies,
 * matching theleo.zone's heading behaviour.
 */
(function () {
    'use strict';

    function slugify(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    function addHeadingAnchors() {
        var body = document.getElementById('post-entry') || document.getElementById('page-entry');
        if (!body) { return; }

        body.querySelectorAll('h1, h2, h3, h4').forEach(function (h) {
            if (!h.id) { h.id = slugify(h.textContent); }
            if (h.querySelector('a.anchor')) { return; }

            var a       = document.createElement('a');
            a.href      = '#' + h.id;
            a.className = 'anchor';
            a.setAttribute('aria-hidden', 'true');
            a.textContent = '#';
            h.appendChild(a);
        });
    }

    document.addEventListener('DOMContentLoaded', addHeadingAnchors);

}());
