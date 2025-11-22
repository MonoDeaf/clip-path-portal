import { state } from './state.js';
import { dom } from './domElements.js';

export function initializeGridDrawer() {
    window.addEventListener('resize', drawGrid);
    drawGrid();
}

export function drawGrid() {
    const rect = dom.canvas.getBoundingClientRect();
    dom.canvas.width = rect.width * window.devicePixelRatio;
    dom.canvas.height = rect.height * window.devicePixelRatio;
    dom.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    dom.canvas.style.width = rect.width + 'px';
    dom.canvas.style.height = rect.height + 'px';

    dom.ctx.clearRect(0, 0, dom.canvas.width, dom.canvas.height);

    if (state.mode === 'polygon') {
        drawGridLines(rect);
        drawPolygonPoints(rect);
    }
}

function drawGridLines(rect) {
    dom.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    dom.ctx.lineWidth = 1;

    const step = rect.width * (state.gridSize / 100);

    for (let i = 0; i <= 100 / state.gridSize; i++) {
        const pos = i * step;
        dom.ctx.beginPath();
        dom.ctx.moveTo(pos, 0);
        dom.ctx.lineTo(pos, rect.height);
        dom.ctx.stroke();

        dom.ctx.beginPath();
        dom.ctx.moveTo(0, pos);
        dom.ctx.lineTo(rect.width, pos);
        dom.ctx.stroke();
    }
}

function drawPolygonPoints(rect) {
    dom.ctx.fillStyle = '#00ffff';
    state.polygonPoints.forEach((point, i) => {
        const x = (point.x / 100) * rect.width;
        const y = (point.y / 100) * rect.height;

        dom.ctx.beginPath();
        dom.ctx.arc(x, y, 4, 0, Math.PI * 2);
        dom.ctx.fill();

        if (i > 0) {
            const prev = state.polygonPoints[i - 1];
            const prevX = (prev.x / 100) * rect.width;
            const prevY = (prev.y / 100) * rect.height;

            dom.ctx.strokeStyle = '#00ffff';
            dom.ctx.lineWidth = 1.5;
            dom.ctx.beginPath();
            dom.ctx.moveTo(prevX, prevY);
            dom.ctx.lineTo(x, y);
            dom.ctx.stroke();
        }

        if (i === state.polygonPoints.length - 1 && state.polygonPoints.length >= 3) {
            const first = state.polygonPoints[0];
            const firstX = (first.x / 100) * rect.width;
            const firstY = (first.y / 100) * rect.height;

            dom.ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
            dom.ctx.lineWidth = 1;
            dom.ctx.setLineDash([5, 5]);
            dom.ctx.beginPath();
            dom.ctx.moveTo(x, y);
            dom.ctx.lineTo(firstX, firstY);
            dom.ctx.stroke();
            dom.ctx.setLineDash([]);
        }
    });
}