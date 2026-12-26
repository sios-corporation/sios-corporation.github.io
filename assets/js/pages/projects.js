const filter = document.querySelector('#filter')
const category = document.querySelector('#category')
function update() {
	let count = 0
	for (const card of document.querySelectorAll('.card')) {
		card.hidden = Boolean(category.value && card.dataset.category !== category.value) ||
			!card.textContent.toLowerCase().includes(filter.value.trim().toLowerCase())
		if (!card.hidden) count++
	}
	document.querySelector('#empty').hidden = count > 0
}
filter.oninput = category.onchange = update
