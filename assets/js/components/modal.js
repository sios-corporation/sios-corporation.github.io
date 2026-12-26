for (const modal of document.querySelectorAll('dialog')) {
	modal.querySelector('[data-close]').onclick = () => modal.close()
	modal.addEventListener('click', e => {
		if (e.target === modal) modal.close()
	})
}
const viewer = document.querySelector('#viewer')
for (const link of document.querySelectorAll('[data-preview], figure a[href$=".png"]')) {
	link.onclick = event => {
		event.preventDefault()
		const image = viewer.querySelector('img')
		image.src = link.href
		image.alt = link.querySelector('img').alt
		viewer.showModal()
	}
}
