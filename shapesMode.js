import { state } from './state.js';
import { dom } from './domElements.js';
import { updateClipPath } from './clipPathGenerator.js';
import { drawGrid } from './gridDrawer.js';

const SHAPES = {
    standard: [
        { x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }
    ],
    diamond: [
        { x: 50, y: 0 }, { x: 100, y: 50 }, { x: 50, y: 100 }, { x: 0, y: 50 }
    ],
    hexagon: [
        { x: 25, y: 0 }, { x: 75, y: 0 }, { x: 100, y: 50 }, { x: 75, y: 100 }, { x: 25, y: 100 }, { x: 0, y: 50 }
    ],
    heart: [
        { x: 50, y: 15 }, { x: 75, y: 0 }, { x: 100, y: 25 }, { x: 100, y: 50 }, { x: 50, y: 100 }, { x: 0, y: 50 }, { x: 0, y: 25 }, { x: 25, y: 0 }
    ],
    house: [
        { x: 50, y: 0 }, { x: 100, y: 40 }, { x: 100, y: 100 }, { x: 0, y: 100 }, { x: 0, y: 40 }
    ],
    star: [
        { x: 50, y: 0 }, { x: 61, y: 35 }, { x: 98, y: 35 }, { x: 68, y: 57 }, { x: 79, y: 91 }, { x: 50, y: 70 }, { x: 21, y: 91 }, { x: 32, y: 57 }, { x: 2, y: 35 }, { x: 39, y: 35 }
    ],
    arrow: [
        { x: 0, y: 30 }, { x: 60, y: 30 }, { x: 60, y: 0 }, { x: 100, y: 50 }, { x: 60, y: 100 }, { x: 60, y: 70 }, { x: 0, y: 70 }
    ],
    tripod: [
        { x: 20, y: 0 }, { x: 80, y: 0 }, { x: 80, y: 20 }, { x: 100, y: 20 }, { x: 100, y: 50 }, { x: 80, y: 50 }, { x: 80, y: 100 }, { x: 60, y: 100 }, { x: 60, y: 70 }, { x: 40, y: 70 }, { x: 40, y: 100 }, { x: 20, y: 100 }, { x: 20, y: 50 }, { x: 0, y: 50 }, { x: 0, y: 20 }, { x: 20, y: 20 }
    ],
    asterisk: [
        {x: 50, y: 0}, {x: 58, y: 35}, {x: 85, y: 15}, {x: 65, y: 50}, {x: 85, y: 85}, {x: 58, y: 65}, {x: 50, y: 100}, {x: 42, y: 65}, {x: 15, y: 85}, {x: 35, y: 50}, {x: 15, y: 15}, {x: 42, y: 35}
    ],
    plus: [
        {x: 35, y: 0}, {x: 65, y: 0}, {x: 65, y: 35}, {x: 100, y: 35}, {x: 100, y: 65}, {x: 65, y: 65}, {x: 65, y: 100}, {x: 35, y: 100}, {x: 35, y: 65}, {x: 0, y: 65}, {x: 0, y: 35}, {x: 35, y: 35}
    ],
    shield: [
        {x: 0, y: 0}, {x: 100, y: 0}, {x: 100, y: 50}, {x: 50, y: 100}, {x: 0, y: 50}
    ],
    message: [
        {x: 0, y: 0}, {x: 100, y: 0}, {x: 100, y: 75}, {x: 40, y: 75}, {x: 20, y: 100}, {x: 20, y: 75}, {x: 0, y: 75}
    ],
    clover: [
        {x: 50, y: 30}, {x: 100, y: 0}, {x: 100, y: 100}, {x: 50, y: 70}, {x: 0, y: 100}, {x: 0, y: 0}
    ],
    bolt: [
        {x: 40, y: 0}, {x: 100, y: 0}, {x: 60, y: 45}, {x: 90, y: 45}, {x: 20, y: 100}, {x: 45, y: 55}, {x: 10, y: 55}
    ]
};

export function initializeShapesMode() {
    // Handle predefined shape buttons
    dom.shapeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const shapeName = btn.dataset.shape;
            
            // UI state
            dom.shapeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Internal state
            state.selectedShape = shapeName;
            state.polygonPoints = JSON.parse(JSON.stringify(SHAPES[shapeName]));
            
            updateClipPath();
            drawGrid();
        });
    });

    // Handle Custom Path Inputs
    dom.customPathInput.addEventListener('input', (e) => {
        state.customSvgPath = e.target.value.trim();
        if (state.customSvgPath) {
            state.selectedShape = 'custom-svg';
            dom.shapeButtons.forEach(b => b.classList.remove('active'));
            convertPathToPoints();
        } else {
            state.selectedShape = 'standard';
            state.polygonPoints = JSON.parse(JSON.stringify(SHAPES.standard));
        }
        updateClipPath();
        drawGrid();
    });

    dom.pathViewboxInput.addEventListener('input', (e) => {
        state.pathViewbox = parseInt(e.target.value) || 24;
        if (state.selectedShape === 'custom-svg') {
            convertPathToPoints();
        }
        updateClipPath();
        drawGrid();
    });
}

/**
 * Converts an SVG path string into a normalized set of polygon points (0-100 scale).
 * This makes custom paths compatible with smoothing and standard CSS polygon output.
 */
function convertPathToPoints() {
    const pathEl = document.getElementById('sampler-path');
    if (!pathEl || !state.customSvgPath) return;

    try {
        pathEl.setAttribute('d', state.customSvgPath);
        const length = pathEl.getTotalLength();
        
        // If path is invalid or zero-length, fallback
        if (length === 0) return;

        const points = [];
        const samples = 120; // Enough detail for most icons/shapes
        const viewbox = state.pathViewbox || 24;

        for (let i = 0; i < samples; i++) {
            const p = pathEl.getPointAtLength((i / samples) * length);
            points.push({
                x: (p.x / viewbox) * 100,
                y: (p.y / viewbox) * 100
            });
        }

        // Close path if necessary (standard polygon behavior)
        state.polygonPoints = points;
    } catch (e) {
        console.warn("Invalid SVG path data provided.");
    }
}