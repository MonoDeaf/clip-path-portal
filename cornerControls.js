import { state } from './state.js';
import { dom } from './domElements.js';
import { updateClipPath } from './clipPathGenerator.js';

export function initializeCornerControls() {
    setupCornerSliders();
    setupInvertCheckboxes();
    setupWidthSliders();
    setupEdgeTypeRadios();
    setupAngleSliders();
    setupTrapezoidControls();
    setupSmoothnessControls();
}

function setupCornerSliders() {
    Object.entries(dom.sliders).forEach(([corner, slider]) => {
        slider.addEventListener('input', (e) => {
            state.corners[corner] = parseInt(e.target.value);
            slider.nextElementSibling.textContent = `${e.target.value}%`;
            updateClipPath();
        });
    });
}

function setupInvertCheckboxes() {
    Object.entries(dom.invertCheckboxes).forEach(([corner, checkbox]) => {
        checkbox.addEventListener('change', (e) => {
            state.inverted[corner] = e.target.checked;
            dom.widthControls[corner].style.display = e.target.checked ? 'block' : 'none';
            updateClipPath();
        });
    });
}

function setupWidthSliders() {
    Object.entries(dom.widthSliders).forEach(([corner, slider]) => {
        slider.addEventListener('input', (e) => {
            state.widths[corner] = parseInt(e.target.value);
            slider.nextElementSibling.textContent = `${e.target.value}%`;
            updateClipPath();
        });
    });
}

function setupEdgeTypeRadios() {
    ['tl', 'tr', 'br', 'bl'].forEach(corner => {
        const radios = document.querySelectorAll(`input[name="${corner}-edge-type"]`);
        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                state.edgeTypes[corner] = e.target.value;
                dom.angleControls[corner].style.display = e.target.value === 'angled' ? 'block' : 'none';
                updateClipPath();
            });
        });
    });
}

function setupAngleSliders() {
    Object.entries(dom.angleSliders).forEach(([corner, slider]) => {
        slider.addEventListener('input', (e) => {
            state.angles[corner] = parseInt(e.target.value);
            slider.nextElementSibling.textContent = `${e.target.value}°`;
            updateClipPath();
        });
    });
}

function setupTrapezoidControls() {
    Object.entries(dom.trapSliders).forEach(([position, slider]) => {
        slider.addEventListener('input', (e) => {
            state.trapezoids[position] = parseInt(e.target.value);
            slider.nextElementSibling.textContent = `${e.target.value}%`;
            dom.trapWidthControls[position].style.display = e.target.value > 0 ? 'block' : 'none';
            updateClipPath();
        });
    });

    Object.entries(dom.trapWidthSliders).forEach(([position, slider]) => {
        slider.addEventListener('input', (e) => {
            state.trapezoidWidths[position] = parseInt(e.target.value);
            slider.nextElementSibling.textContent = `${e.target.value}%`;
            updateClipPath();
        });
    });
}

function setupSmoothnessControls() {
    [dom.smoothnessSlider, dom.smoothnessSliderPolygon].forEach(slider => {
        slider.addEventListener('input', (e) => {
            state.smoothness = parseInt(e.target.value);
            slider.nextElementSibling.textContent = e.target.value;
            updateClipPath();
        });
    });

    [dom.radiusSlider, dom.radiusSliderPolygon].forEach(slider => {
        slider.addEventListener('input', (e) => {
            state.radius = parseInt(e.target.value);
            slider.nextElementSibling.textContent = e.target.value;
            updateClipPath();
        });
    });
}