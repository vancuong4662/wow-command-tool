function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = callback;
    document.head.appendChild(script);
}

const scripts = [
    'js/support.js',
    'js/modal.js'
];

function loadScriptsSequentially(scripts, index = 0) {
    if (index < scripts.length) {
        loadScript(scripts[index], () => loadScriptsSequentially(scripts, index + 1));
    }
}

loadScriptsSequentially(scripts);