document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Tab Switching Logic
    const tabGroups = document.querySelectorAll('.tabs');
    console.log('Found tab groups:', tabGroups.length);

    tabGroups.forEach(group => {
        const btns = group.querySelectorAll('.tab-btn');

        btns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent default button behavior
                console.log('Tab clicked:', btn.textContent);

                // Find the parent section or container to scope the content search
                const container = group.parentElement;
                const contents = container.querySelectorAll('.tab-content');

                // Remove active class from buttons in this group
                btns.forEach(b => b.classList.remove('active'));
                // Remove active class from contents in this container
                contents.forEach(c => c.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Add active class to target content
                const tabId = btn.getAttribute('data-tab');
                const targetContent = container.querySelector(`#${tabId}`);

                if (targetContent) {
                    console.log('Activating content:', tabId);
                    targetContent.classList.add('active');
                } else {
                    console.error('Target content not found for:', tabId);
                }
            });
        });
    });
});
