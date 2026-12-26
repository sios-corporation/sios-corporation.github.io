const root = document.documentElement
const button = document.querySelector('#theme')

function applyTheme(theme) {
	const light = theme === 'light'
	root.dataset.theme = light ? 'light' : 'dark'
	button.querySelector('.icon').className = light ? 'icon i-moon' : 'icon i-sun'
	button.title = light ? 'Switch to dark theme' : 'Switch to light theme'
	button.setAttribute('aria-label', button.title)
}

let saved
try {
	saved = localStorage.getItem('sios-theme')
} catch {}
applyTheme(saved)

button.onclick = () => {
	applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light')
	try {
		localStorage.setItem('sios-theme', root.dataset.theme)
	} catch {}
}
