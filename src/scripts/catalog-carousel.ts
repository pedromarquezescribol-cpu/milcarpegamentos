/**
 * Controla el carrusel completo de `/catalogo` (un pegamento a la vez: Pegacola,
 * Fixocola o Silicona Líquida) con flechas verdes, teclado y soporte de hash (`#id`).
 */
function setupCatalogCarousel(root: HTMLElement) {
	const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-catalog-slide]'));
	const prevButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-catalog-prev]'));
	const nextButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-catalog-next]'));

	if (!slides.length) return;

	let current = 0;

	const findIndexByHash = (): number => {
		const hash = window.location.hash.replace('#', '').toLowerCase();
		if (!hash) return 0;
		const matched = slides.findIndex((slide) => (slide.dataset.slideId || '').toLowerCase() === hash);
		return matched >= 0 ? matched : 0;
	};

	const show = (index: number, updateHash = true) => {
		current = (index + slides.length) % slides.length;
		const activeId = slides[current]?.dataset.slideId;

		slides.forEach((slide, slideIndex) => {
			const isActive = slideIndex === current;
			slide.hidden = !isActive;
			slide.dataset.active = String(isActive);
			slide.setAttribute('aria-hidden', String(!isActive));
		});

		if (updateHash && activeId) {
			try {
				window.history.replaceState(null, '', `#${activeId}`);
			} catch {
				// Ignorar si replaceState no está permitido.
			}
		}
	};

	prevButtons.forEach((btn) => {
		btn.addEventListener('click', () => {
			show(current - 1);
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	});

	nextButtons.forEach((btn) => {
		btn.addEventListener('click', () => {
			show(current + 1);
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	});

	window.addEventListener('hashchange', () => {
		show(findIndexByHash(), false);
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'ArrowLeft') show(current - 1);
		if (event.key === 'ArrowRight') show(current + 1);
	});

	show(findIndexByHash(), false);
}

document.querySelectorAll<HTMLElement>('[data-catalog-carousel]').forEach(setupCatalogCarousel);
