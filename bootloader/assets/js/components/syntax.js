for (const el of document.querySelectorAll('pre code')) {
	if (el.children.length || !/^(boot|entry|timeout)\s*\{/.test(el.textContent.trim())) continue
	const tokens = el.textContent.split(/("[^"\n]*"|[\w-]+(?=\s*:)|\b\d+s?\b)/g)
	el.replaceChildren()
	tokens.forEach((text,i) => {
		if (i%2 === 0) return el.append(text)
		const span = document.createElement('span')
		span.className = 'syntax-' + (text.startsWith('"') ? 'string' : /^\d/.test(text) ? 'number' : 'property')
		span.textContent = text
		el.append(span)
	})
}
