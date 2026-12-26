const button = document.querySelector('#menu')
const nav = document.querySelector('#navigation')
function toggle(open) {
	button.setAttribute('aria-expanded', open)
	nav.classList.toggle('open', open)
}
button.onclick = () => toggle(!nav.classList.contains('open'))
document.addEventListener('keydown', e => {
	if (e.key === 'Escape') toggle(false)
})
document.addEventListener('click', e => {
	if (!button.contains(e.target)) toggle(false)
})
