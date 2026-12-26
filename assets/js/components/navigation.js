const button = document.querySelector('#menu')
const nav = document.querySelector('#navigation')
function toggle(open) {
	button.setAttribute('aria-expanded', open)
	nav.classList.toggle('open', open)
	button.querySelector('.icon').className = open ? 'icon i-close' : 'icon i-menu'
	button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
}
button.onclick = () => toggle(!nav.classList.contains('open'))
document.addEventListener('keydown', e => {
	if (e.key === 'Escape') toggle(false)
})
document.addEventListener('click', e => {
	if (!button.contains(e.target)) toggle(false)
})
