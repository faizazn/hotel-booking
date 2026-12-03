/**
 * Luxury Hotel - Main Script
 * Handles: counters, services image switcher, navbar scroll, active nav link.
 */
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        initCounters();
        initServiceSwitcher();
        initNavbarScrollSpy();
        initBookingForm();
        setCurrentYear();
    });

    /* ---------- Animated Counters ---------- */
    function initCounters() {
        const counters = document.querySelectorAll('.counter-value');
        if (!counters.length) return;

        const animate = (el) => {
            const target = +el.dataset.target;
            const duration = 1800;
            const start = performance.now();

            const tick = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                // Ease-out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(eased * target).toLocaleString() + '+';
                if (progress < 1) requestAnimationFrame(tick);
                else el.textContent = target.toLocaleString() + '+';
            };
            requestAnimationFrame(tick);
        };

        // Only animate when section enters viewport
        const section = document.querySelector('.counter-section');
        if (!section) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    counters.forEach(animate);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        observer.observe(section);
    }

    /* ---------- Services Image Switcher ---------- */
    function initServiceSwitcher() {
        const items = document.querySelectorAll('.service-item');
        const preview = document.getElementById('serviceImage');
        if (!items.length || !preview) return;

        items.forEach((item) => {
            item.addEventListener('mouseenter', () => {
                const src = item.dataset.img;
                if (!src) return;
                preview.style.opacity = '0';
                const img = new Image();
                img.onload = () => {
                    preview.src = src;
                    preview.style.opacity = '1';
                };
                img.src = src;
            });
        });

        // Add smooth fade
        preview.style.transition = 'opacity 0.3s ease';
    }

    /* ---------- Navbar active link on scroll ---------- */
    function initNavbarScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.site-header .nav-link');
        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        link.classList.toggle(
                            'active',
                            link.getAttribute('href') === `#${entry.target.id}`
                        );
                    });
                }
            });
        }, {
            rootMargin: '-40% 0px -55% 0px',
            threshold: 0
        });

        sections.forEach((sec) => observer.observe(sec));
    }

    /* ---------- Booking form ---------- */
    function initBookingForm() {
        const form = document.querySelector('.booking-form');
        if (!form) return;

        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');
        const today = new Date().toISOString().split('T')[0];

        checkIn.min = today;
        checkOut.min = today;

        checkIn.addEventListener('change', () => {
            checkOut.min = checkIn.value || today;
            if (checkOut.value && checkOut.value < checkIn.value) {
                checkOut.value = checkIn.value;
            }
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Demo alert — replace with real booking logic
            alert('Checking availability… (demo)');
        });
    }

    /* ---------- Auto year in footer ---------- */
    function setCurrentYear() {
        const yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();
    }
})();
