if (document.querySelector('#toc')) import('./components/sidebar.js')
if (document.querySelector('[data-preview]')) import('./components/preview.js')
if (document.querySelector('#versions')) import('./pages/releases.js')
if (document.querySelector('pre')) import('./components/syntax.js')
