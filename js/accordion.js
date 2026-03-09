// accordion.js - FAQ 아코디언 로직

document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');

            // Is current item open?
            const isExpanded = header.getAttribute('aria-expanded') === 'true';

            // Single open mode: close all others
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.setAttribute('aria-expanded', 'false');
                h.parentElement.querySelector('.accordion-content').style.maxHeight = null;
            });

            // If current was not open, open it
            if (!isExpanded) {
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
});

