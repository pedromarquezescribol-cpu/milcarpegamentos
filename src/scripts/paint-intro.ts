/**
 * Controla la salida rápida del telón inicial en `/`.
 * Marca la sesión para evitar que aparezca en navegaciones internas.
 */
function setupPaintIntro() {
	const overlay = document.querySelector<HTMLElement>('[data-paint-intro]');
	if (!overlay || overlay.dataset.skip === 'true') return;

	try {
		sessionStorage.setItem('milcar_intro_seen', '1');
	} catch {
		// Ignorar si sessionStorage no está disponible.
	}

	const hide = () => {
		overlay.classList.add('hidden');
		overlay.remove();
	};

	const startExit = () => {
		overlay.classList.add('is-leaving');
		overlay.addEventListener('transitionend', hide, { once: true });
		window.setTimeout(hide, 650);
	};

	window.requestAnimationFrame(() => {
		window.setTimeout(startExit, 220);
	});
}

setupPaintIntro();
