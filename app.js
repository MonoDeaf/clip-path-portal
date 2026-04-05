import { state } from './state.js';
import { generateUI } from './uiGenerator.js';
import { initializeDomElements } from './domElements.js';
import { initializeModeToggle } from './modeToggle.js';
import { initializeCornerControls } from './cornerControls.js';
import { initializeShapesMode } from './shapesMode.js';
import { initializeGridDrawer } from './gridDrawer.js';
import { initializeCopyButton } from './utils.js';
import { initializeIndentation } from './indentation.js';
import { updateClipPath } from './clipPathGenerator.js';

// Initialize all modules
function init() {
    generateUI();
    initializeDomElements();
    initializeModeToggle();
    initializeCornerControls();
    initializeShapesMode();
    initializeIndentation();
    initializeGridDrawer();
    initializeCopyButton();
    updateClipPath();
}

init();