const preview = document.querySelector('[data-preview]')
const buttons = document.querySelectorAll('[data-shot]')
for (const button of buttons) {
	button.onclick = () => {
		const image = preview.querySelector('img')
		image.src = preview.href = '/sios-bootloader/assets/' + button.dataset.shot + '.png'
		image.alt = button.textContent.trim()
		buttons.forEach(item => item.setAttribute('aria-pressed', item === button))
	}
}
