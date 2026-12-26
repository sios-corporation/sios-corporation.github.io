const input = document.querySelector('#release-filter')
const select = document.querySelector('#versions')
input.oninput = () => {
	let count = 0
	for (const item of document.querySelectorAll('.release')) {
		item.hidden = !item.textContent.toLowerCase().includes(input.value.trim().toLowerCase())
		if (!item.hidden) count++
	}
	document.querySelector('#none').hidden = count > 0
}
select.onchange = () => {
	if (!select.value) return
	input.value = ''
	input.oninput()
	location.hash = select.value
}
