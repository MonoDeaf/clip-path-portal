import { state } from './state.js';
import { dom } from './domElements.js';
import { updateClipPath } from './clipPathGenerator.js';
import { drawGrid } from './gridDrawer.js';

export function initializeModeToggle() {
    dom.modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            dom.modeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.mode = btn.dataset.mode;
            switchMode();
        });
    });
}

function switchMode() {
    if (state.mode === 'corners') {
        dom.cornerControls.style.display = 'block';
        dom.shapesControls.style.display = 'none';
        dom.instructions.innerHTML = '<p>Adjust corner clips using the controls →</p>';
        dom.previewContainer.classList.remove('is-square');
        updateClipPath();
    } else {
        dom.cornerControls.style.display = 'none';
        dom.shapesControls.style.display = 'block';
        dom.instructions.innerHTML = '<p>Select a preset shape to begin customizing its edges.</p>';
        dom.previewContainer.classList.add('is-square');
        updateClipPath();
    }
    drawGrid();
}



