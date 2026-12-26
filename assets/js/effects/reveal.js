const observer = new IntersectionObserver(entries => {
	for (const entry of entries) {
		if (!entry.isIntersecting) continue
		entry.target.classList.add('arrive')
		observer.unobserve(entry.target)
	}
})
document.querySelectorAll('.card,.grid article').forEach(el => observer.observe(el))
