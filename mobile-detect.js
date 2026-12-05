document.addEventListener('DOMContentLoaded', () => {
    const mobile = window.matchMedia('(max-width: 768px)');

    if (mobile.matches) {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'ios-styles.css';
        document.head.appendChild(css);

        const script = document.createElement('script');
        script.src = 'ios-interface.js?v=2';
        script.onload = () => window.initIOSInterface();
        document.body.appendChild(script);
    }

    mobile.addEventListener('change', () => location.reload());
});