import { state } from './state.js';
import { initializeDomElements } from './domElements.js';
import { initializeModeToggle } from './modeToggle.js';
import { initializeCornerControls } from './cornerControls.js';
import { initializePolygonMode } from './polygonMode.js';
import { initializeGridDrawer } from './gridDrawer.js';
import { initializeCopyButton } from './utils.js';
import { updateClipPath } from './clipPathGenerator.js';

// Initialize all modules
function init() {
    initializeDomElements();
    initializeModeToggle();
    initializeCornerControls();
    initializePolygonMode();
    initializeGridDrawer();
    initializeCopyButton();
    updateClipPath();
}

init();