import { dom } from './domElements.js';

export function generateUI() {
    generateCornerControls();
    generateShapesGrid();
}

function generateCornerControls() {
    const container = document.getElementById('corner-grid-container');
    if (!container) return;

    const corners = [
        { id: 'tl', label: 'Top-Left' },
        { id: 'tr', label: 'Top-Right' },
        { id: 'br', label: 'Bot-Right' },
        { id: 'bl', label: 'Bot-Left' }
    ];

    container.innerHTML = corners.map(c => `
        <div class="corner-control">
            <div class="control-header">
                <label class="checkbox-label">
                    <input type="checkbox" id="${c.id}-invert" class="invert-checkbox">
                    <span>Invert ${c.label}</span>
                </label>
            </div>
            <div class="slider-pill" style="--percent: 0%">
                <label>Size</label>
                <input type="range" id="${c.id}-slider" min="0" max="100" value="0">
                <span class="value-display">0%</span>
            </div>
            <div class="width-control" id="${c.id}-width-control" style="display: none;">
                <div class="slider-pill" style="--percent: 10%">
                    <label>Width</label>
                    <input type="range" id="${c.id}-width-slider" min="0" max="100" value="10">
                    <span class="value-display">10%</span>
                </div>
                <div class="edge-type-control">
                    <label class="radio-label">
                        <input type="radio" name="${c.id}-edge-type" value="hard" checked>
                        <span>Hard</span>
                    </label>
                    <label class="radio-label">
                        <input type="radio" name="${c.id}-edge-type" value="angled">
                        <span>Angled</span>
                    </label>
                </div>
                <div class="angle-control" id="${c.id}-angle-control" style="display: none;">
                    <div class="slider-pill" style="--percent: 50%">
                        <label>Angle</label>
                        <input type="range" id="${c.id}-angle-slider" min="0" max="90" value="45">
                        <span class="value-display">45°</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function generateShapesGrid() {
    const container = document.getElementById('shapes-grid-container');
    if (!container) return;

    const shapes = [
        { id: 'standard', label: 'Standard', path: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
        { id: 'diamond', label: 'Diamond', path: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' },
        { id: 'hexagon', label: 'Hexagon', path: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' },
        { id: 'heart', label: 'Heart', path: 'polygon(50% 15%, 75% 0%, 100% 25%, 100% 50%, 50% 100%, 0% 50%, 0% 25%, 25% 0%)' },
        { id: 'house', label: 'House', path: 'polygon(50% 0%, 100% 40%, 100% 100%, 0% 100%, 0% 40%)' },
        { id: 'star', label: 'Star', path: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' },
        { id: 'arrow', label: 'Arrow', path: 'polygon(0% 30%, 60% 30%, 60% 0%, 100% 50%, 60% 100%, 60% 70%, 0% 70%)' },
        { id: 'tripod', label: 'Tripod', path: 'polygon(20% 0%, 80% 0%, 80% 20%, 100% 20%, 100% 50%, 80% 50%, 80% 100%, 60% 100%, 60% 70%, 40% 70%, 40% 100%, 20% 100%, 20% 50%, 0% 50%, 0% 20%, 20% 20%)' },
        { id: 'asterisk', label: 'Asterisk', path: 'polygon(50% 0%, 58% 35%, 85% 15%, 65% 50%, 85% 85%, 58% 65%, 50% 100%, 42% 65%, 15% 85%, 35% 50%, 15% 15%, 42% 35%)' },
        { id: 'plus', label: 'Plus', path: 'polygon(35% 0%, 65% 0%, 65% 35%, 100% 35%, 100% 65%, 65% 65%, 65% 100%, 35% 100%, 35% 65%, 0% 65%, 0% 35%, 35% 35%)' },
        { id: 'shield', label: 'Shield', path: 'polygon(0% 0%, 100% 0%, 100% 50%, 50% 100%, 0% 50%)' },
        { id: 'message', label: 'Message', path: 'polygon(0% 0%, 100% 0%, 100% 75%, 40% 75%, 20% 100%, 20% 75%, 0% 75%)' },
        { id: 'clover', label: 'Banner', path: 'polygon(50% 30%, 100% 0%, 100% 100%, 50% 70%, 0% 100%, 0% 0%)' },
        { id: 'bolt', label: 'Bolt', path: 'polygon(40% 0%, 100% 0%, 60% 45%, 90% 45%, 20% 100%, 45% 55%, 10% 55%)' }
    ];

    container.innerHTML = shapes.map(s => `
        <button class="shape-btn ${s.id === 'standard' ? 'active' : ''}" data-shape="${s.id}">
            <div class="shape-icon" style="clip-path: ${s.path}"></div>
            <span>${s.label}</span>
        </button>
    `).join('');
}