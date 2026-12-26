const root = document.documentElement
try {
	root.dataset.theme = localStorage.getItem('sios-theme') || 'dark'
} catch {}
document.querySelector('#theme').onclick = () => {
	root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
	try {
		localStorage.setItem('sios-theme', root.dataset.theme)
	} catch {}
}
