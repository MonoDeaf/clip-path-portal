import { state } from './state.js';
import { dom } from './domElements.js';
import { updateClipPath } from './clipPathGenerator.js';
import { drawGrid } from './gridDrawer.js';

export function initializePolygonMode() {
    dom.previewElement.addEventListener('click', handlePolygonClick);
    dom.clearPointsBtn.addEventListener('click', clearPoints);
    dom.undoPointBtn.addEventListener('click', undoPoint);
}

function handlePolygonClick(e) {
    if (state.mode !== 'polygon') return;

    const rect = dom.previewElement.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const snappedX = Math.round(x / state.gridSize) * state.gridSize;
    const snappedY = Math.round(y / state.gridSize) * state.gridSize;

    if (state.polygonPoints.length >= 3) {
        const first = state.polygonPoints[0];
        const dist = Math.sqrt(Math.pow(snappedX - first.x, 2) + Math.pow(snappedY - first.y, 2));
        if (dist < state.gridSize * 1.5) {
            updateClipPath();
            return;
        }
    }

    state.polygonPoints.push({ x: snappedX, y: snappedY });
    updatePointList();
    updateClipPath();
    drawGrid();
}

function clearPoints() {
    state.polygonPoints = [];
    updatePointList();
    updateClipPath();
    drawGrid();
}

function undoPoint() {
    state.polygonPoints.pop();
    updatePointList();
    updateClipPath();
    drawGrid();
}

export function updatePointList() {
    if (state.polygonPoints.length === 0) {
        dom.pointList.innerHTML = '<div class="point-item">No points yet. Click on the preview to add points.</div>';
    } else {
        dom.pointList.innerHTML = state.polygonPoints.map((p, i) => 
            `<div class="point-item">Point ${i + 1}: ${p.x}% ${p.y}%</div>`
        ).join('');
    }
}