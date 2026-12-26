for (const card of document.querySelectorAll('.spotlight')) {
	card.onpointermove = event => {
		const rect = card.getBoundingClientRect()
		card.style.setProperty('--x', event.clientX - rect.left + 'px')
		card.style.setProperty('--y', event.clientY - rect.top + 'px')
	}
}
