const panel = document.querySelector('#search')
const input = panel.querySelector('input')
const results = panel.querySelector('#results')
let entries
function render() {
	results.replaceChildren()
	for (const [title, url] of entries || []) {
		if (!title.toLowerCase().includes(input.value.trim().toLowerCase())) continue
		const link = document.createElement('a')
		link.href = url
		const arrow = document.createElement('span')
		arrow.className = 'icon i-chevron-right'
		arrow.setAttribute('aria-hidden', 'true')
		link.append(title, arrow)
		link.onclick = () => panel.close()
		results.append(link)
	}
	if (!results.children.length) results.textContent = 'No matches'
}
async function openSearch() {
	panel.showModal()
	input.focus()
	input.select()
	try {
		entries ??= await fetch('/search.json').then(r => r.json())
		render()
	} catch {
		results.textContent = 'Search unavailable. Try again later.'
	}
}
document.querySelector('#find').onclick = openSearch
input.oninput = render
input.onkeydown = e => {
	if (e.key === 'Enter') results.querySelector('a')?.click()
}
document.addEventListener('keydown', e => {
	if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
		e.preventDefault()
		openSearch()
	}
})
