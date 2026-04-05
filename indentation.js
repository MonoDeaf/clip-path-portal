import { state } from './state.js';
import { dom } from './domElements.js';
import { updateClipPath } from './clipPathGenerator.js';

let activeSide = null;

export function initializeIndentation() {
    setupDepthSlider();
    setupWidthSlider();
    renderIndentationSelector();
}

function setupDepthSlider() {
    const slider = dom.indentDepthSlider;
    if (!slider) return;

    slider.addEventListener('input', (e) => {
        if (!activeSide) return;
        const val = parseInt(e.target.value);
        state.indentationDepths[activeSide] = val;
        slider.nextElementSibling.textContent = `${val}%`;
        
        const min = parseInt(slider.min);
        const max = parseInt(slider.max);
        const percent = ((val - min) / (max - min)) * 100;
        slider.parentElement.style.setProperty('--percent', `${percent}%`);
        
        updateClipPath();
    });
}

function setupWidthSlider() {
    const slider = dom.indentWidthSlider;
    if (!slider) return;

    slider.addEventListener('input', (e) => {
        if (!activeSide) return;
        const val = parseInt(e.target.value);
        state.indentationWidths[activeSide] = val;
        slider.nextElementSibling.textContent = `${val}%`;
        
        const min = parseInt(slider.min);
        const max = parseInt(slider.max);
        const percent = ((val - min) / (max - min)) * 100;
        slider.parentElement.style.setProperty('--percent', `${percent}%`);
        
        updateClipPath();
    });
}

function updateIndentationSlidersUI(side) {
    if (!side) {
        dom.indentDepthContainer.style.display = 'none';
        return;
    }

    activeSide = side;
    const sideLabel = side.charAt(0).toUpperCase() + side.slice(1);
    
    // Depth Slider
    const depth = state.indentationDepths[side];
    dom.indentDepthLabel.textContent = `${sideLabel} Depth`;
    dom.indentDepthSlider.value = depth;
    dom.indentDepthSlider.nextElementSibling.textContent = `${depth}%`;
    const dMin = parseInt(dom.indentDepthSlider.min);
    const dMax = parseInt(dom.indentDepthSlider.max);
    const dPercent = ((depth - dMin) / (dMax - dMin)) * 100;
    dom.indentDepthSlider.parentElement.style.setProperty('--percent', `${dPercent}%`);

    // Width Slider
    const width = state.indentationWidths[side];
    dom.indentWidthLabel.textContent = `${sideLabel} Width`;
    dom.indentWidthSlider.value = width;
    dom.indentWidthSlider.nextElementSibling.textContent = `${width}%`;
    const wMin = parseInt(dom.indentWidthSlider.min);
    const wMax = parseInt(dom.indentWidthSlider.max);
    const wPercent = ((width - wMin) / (wMax - wMin)) * 100;
    dom.indentWidthSlider.parentElement.style.setProperty('--percent', `${wPercent}%`);
    
    dom.indentDepthContainer.style.display = 'block';
}

function renderIndentationSelector() {
    const container = dom.indentationSelector;
    if (!container) return;
    
    // Clean up existing dots but preserve the inner-shape-preview background
    container.querySelectorAll('.indent-dot').forEach(dot => dot.remove());
    
    // Defined positions for top, center, and bottom of the sides
    const positions = [18, 50, 82];
    const sides = [
        { name: 'left', positions },
        { name: 'right', positions }
    ];

    sides.forEach(side => {
        side.positions.forEach(pos => {
            const dot = document.createElement('div');
            dot.className = 'indent-dot';
            dot.style.setProperty('--pos', pos);
            dot.dataset.side = side.name;
            dot.dataset.pos = pos;
            
            if (state.indentations[side.name].includes(pos)) {
                dot.classList.add('active');
            }

            dot.addEventListener('click', () => {
                const index = state.indentations[side.name].indexOf(pos);
                if (index > -1) {
                    state.indentations[side.name].splice(index, 1);
                    dot.classList.remove('active');
                } else {
                    state.indentations[side.name].push(pos);
                    dot.classList.add('active');
                }
                
                // Update UI for the side that was just clicked
                if (state.indentations[side.name].length > 0) {
                    updateIndentationSlidersUI(side.name);
                } else if (activeSide === side.name) {
                    // Try to find any other side that has active indents
                    const fallbackSide = ['left', 'right'].find(s => state.indentations[s].length > 0);
                    updateIndentationSlidersUI(fallbackSide || null);
                }
                
                updateClipPath();
            });

            container.appendChild(dot);
        });
    });
}