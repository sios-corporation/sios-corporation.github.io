const toast = document.querySelector('#toast')
let timer
for (const pre of document.querySelectorAll('pre')) {
	const box = document.createElement('div')
	box.className = 'snippet'
	const button = document.createElement('button')
	button.textContent = 'Copy'
	pre.replaceWith(box)
	box.append(button, pre)
	button.onclick = async () => {
		try {
			await navigator.clipboard.writeText(pre.textContent)
			toast.textContent = 'Copied'
		} catch {
			const range = document.createRange()
			range.selectNodeContents(pre)
			const selection = window.getSelection()
			selection.removeAllRanges()
			selection.addRange(range)
			toast.textContent = 'Selected · Press Ctrl+C'
		}
		clearTimeout(timer)
		timer = setTimeout(() => toast.textContent = '', 1900)
	}
}
