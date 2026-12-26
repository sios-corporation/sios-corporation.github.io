const nav = document.querySelector('#toc')
const sections = [...document.querySelectorAll('.prose section[id]')]
const links = sections.map(section => {
	const a = document.createElement('a')
	a.textContent = section.querySelector('h2')?.textContent.trim() || section.id
	a.href = '#' + section.id
	nav.append(a)
	return a
})
function update() {
	const index = sections.findLastIndex(s => s.getBoundingClientRect().top < 160)
	links.forEach((a,i) => a.classList.toggle('active', i === Math.max(index,0)))
}
window.addEventListener('scroll', update, {passive:true})
update()
