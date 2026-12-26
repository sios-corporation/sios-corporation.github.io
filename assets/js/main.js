import './components/navigation.js'
import './components/theme.js'
import './components/modal.js'
import './components/search.js'
import './components/clipboard.js'
import './effects/reveal.js'
import './effects/spotlight.js'

if (document.querySelector('.hero canvas')) import('./effects/background.js')
if (document.querySelector('#filter')) import('./pages/projects.js')
