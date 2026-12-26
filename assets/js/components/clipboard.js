const toast = document.querySelector('#toast')
let timer

for (const pre of document.querySelectorAll('pre')) {
	const box = document.createElement('div')
	box.className = 'snippet'
	const button = document.createElement('button')
	button.type = 'button'
	const glyph = document.createElement('span')
	glyph.setAttribute('aria-hidden', 'true')
	const label = document.createElement('span')
	button.append(glyph, label)
	let reset

	function show(name, text) {
		glyph.className = 'icon i-' + name
		label.textContent = text
	}

	show('copy', 'Copy')
	pre.replaceWith(box)
	box.append(button, pre)

	button.onclick = async () => {
		try {
			await navigator.clipboard.writeText(pre.textContent)
			show('check', 'Copied')
			toast.textContent = 'Copied'
		} catch {
			const range = document.createRange()
			range.selectNodeContents(pre)
			const selection = window.getSelection()
			selection.removeAllRanges()
			selection.addRange(range)
			show('copy', 'Selected')
			toast.textContent = 'Selected · Press Ctrl+C'
		}
		clearTimeout(reset)
		clearTimeout(timer)
		reset = setTimeout(() => show('copy', 'Copy'), 1900)
		timer = setTimeout(() => toast.textContent = '', 1900)
	}
}
