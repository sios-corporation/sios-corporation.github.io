const canvas = document.querySelector('.hero canvas')
const ctx = canvas.getContext('2d')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let w, h, frame, previous = 0, visible = true
function resize() {
	const scale = Math.min(devicePixelRatio, 2)
	w = canvas.clientWidth
	h = canvas.clientHeight
	canvas.width = w * scale
	canvas.height = h * scale
	ctx.setTransform(scale, 0, 0, scale, 0, 0)
	draw(0)
}
function draw(time) {
	ctx.clearRect(0, 0, w, h)
	const t = time * .00032
	const gradient = ctx.createLinearGradient(w*.32,0,w,h*.25)
	gradient.addColorStop(0,'#703fff')
	gradient.addColorStop(.56,'#a071ff')
	gradient.addColorStop(.76,'#dfcaff')
	gradient.addColorStop(1,'#766fff')
	ctx.strokeStyle = ctx.fillStyle = gradient
	const mobile = w < 800
	for (let i = 0; i < 75; i++) {
		const z = i / 74
		ctx.lineWidth = i % 6 ? .7 : 1.3
		ctx.globalAlpha = .14 + .67 * Math.sin(Math.PI*z)
		ctx.beginPath()
		for (let j = 0; j <= 180; j++) {
			const x = j/180
			const u = mobile ? .44 + .59*x : .25+.76*x
			const peak = Math.exp(-((u-.786-.09*Math.cos(z*4+t))**2)*84)
			const wave = .12*Math.sin(16*u+z*5+t)+.07*Math.sin(10*u-z*4+t)
			const y = h*(.47+z*.34+wave-peak*(.28+.1*Math.sin(z*5+t)))
			const px = w*(mobile?x:u)
			ctx.lineTo(px,y)
			if (i%5 === 0 && j%6 === 0) ctx.fillRect(px-1,y-1,2,2)
		}
		ctx.stroke()
	}
}
function tick(time) {
	if (time-previous > 48) {
		previous = time
		draw(time)
	}
	frame = requestAnimationFrame(tick)
}
function sync() {
	cancelAnimationFrame(frame)
	if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick)
}
new ResizeObserver(resize).observe(canvas)
new IntersectionObserver(([entry]) => {
	visible = entry.isIntersecting
	sync()
}).observe(canvas)
motion.onchange = sync
document.addEventListener('visibilitychange', sync)
resize()
