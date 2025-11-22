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
        dom.polygonControls.style.display = 'none';
        dom.instructions.innerHTML = '<p>Adjust corner clips using the controls →</p>';
        updateClipPath();
    } else {
        dom.cornerControls.style.display = 'none';
        dom.polygonControls.style.display = 'block';
        dom.instructions.innerHTML = '<p>Click on the preview to add points (snapped to grid). Click near the first point to close the shape.</p>';
        state.polygonPoints = [];
        updatePointList();
        updateClipPath();
    }
    drawGrid();
}

function updatePointList() {
    if (state.polygonPoints.length === 0) {
        dom.pointList.innerHTML = '<div class="point-item">No points yet. Click on the preview to add points.</div>';
    } else {
        dom.pointList.innerHTML = state.polygonPoints.map((p, i) => 
            `<div class="point-item">Point ${i + 1}: ${p.x}% ${p.y}%</div>`
        ).join('');
    }
}

