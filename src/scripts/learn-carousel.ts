/**
 * Slider infinito en bucle continuo para "Aprende con Milcar" (Inicio y /productos).
 * Respeta siempre el sentido de las flechas y `prefers-reduced-motion`.
 */
function setupLearnCarousel(root: HTMLElement) {
	const track = root.querySelector<HTMLElement>('[data-learn-track]');
	const prev = root.querySelector<HTMLButtonElement>('[data-learn-prev]');
	const next = root.querySelector<HTMLButtonElement>('[data-learn-next]');

	if (!track || !prev || !next) return;

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let isAnimating = false;

	const getStepWidth = (): number => {
		const first = track.firstElementChild as HTMLElement | null;
		if (!first) return 0;
		const styles = window.getComputedStyle(track);
		const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
		return first.getBoundingClientRect().width + gap;
	};

	const slideNext = () => {
		if (isAnimating || track.children.length < 2) return;
		const step = getStepWidth();
		if (!step) return;

		if (reducedMotion.matches) {
			const first = track.firstElementChild;
			if (first) track.appendChild(first);
			return;
		}

		isAnimating = true;
		track.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
		track.style.transform = `translate3d(-${step}px, 0, 0)`;

		const finish = () => {
			track.style.transition = 'none';
			const first = track.firstElementChild;
			if (first) track.appendChild(first);
			track.style.transform = 'translate3d(0, 0, 0)';
			void track.offsetWidth;
			isAnimating = false;
		};

		track.addEventListener('transitionend', finish, { once: true });
		window.setTimeout(() => {
			if (isAnimating) finish();
		}, 500);
	};

	const slidePrev = () => {
		if (isAnimating || track.children.length < 2) return;
		const step = getStepWidth();
		if (!step) return;

		const last = track.lastElementChild;
		if (!last) return;

		if (reducedMotion.matches) {
			track.prepend(last);
			return;
		}

		isAnimating = true;
		track.style.transition = 'none';
		track.prepend(last);
		track.style.transform = `translate3d(-${step}px, 0, 0)`;
		void track.offsetWidth;

		track.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
		track.style.transform = 'translate3d(0, 0, 0)';

		const finish = () => {
			track.style.transition = 'none';
			isAnimating = false;
		};

		track.addEventListener('transitionend', finish, { once: true });
		window.setTimeout(() => {
			if (isAnimating) finish();
		}, 500);
	};

	prev.addEventListener('click', slidePrev);
	next.addEventListener('click', slideNext);
}

document.querySelectorAll<HTMLElement>('[data-learn-carousel]').forEach(setupLearnCarousel);
