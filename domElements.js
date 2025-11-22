export let dom = {};

export function initializeDomElements() {
    dom = {
        previewElement: document.getElementById('preview-element'),
        cssCodeElement: document.getElementById('css-code'),
        copyBtn: document.getElementById('copy-btn'),
        canvas: document.getElementById('grid-canvas'),
        ctx: document.getElementById('grid-canvas').getContext('2d'),
        instructions: document.getElementById('instructions'),
        pointList: document.getElementById('point-list'),

        // Controls
        cornerControls: document.getElementById('corner-controls'),
        polygonControls: document.getElementById('polygon-controls'),

        // Mode buttons
        modeButtons: document.querySelectorAll('.mode-btn'),

        // Sliders
        sliders: {
            tl: document.getElementById('tl-slider'),
            tr: document.getElementById('tr-slider'),
            br: document.getElementById('br-slider'),
            bl: document.getElementById('bl-slider')
        },

        // Invert controls
        invertCheckboxes: {
            tl: document.getElementById('tl-invert'),
            tr: document.getElementById('tr-invert'),
            br: document.getElementById('br-invert'),
            bl: document.getElementById('bl-invert')
        },

        widthControls: {
            tl: document.getElementById('tl-width-control'),
            tr: document.getElementById('tr-width-control'),
            br: document.getElementById('br-width-control'),
            bl: document.getElementById('bl-width-control')
        },

        widthSliders: {
            tl: document.getElementById('tl-width-slider'),
            tr: document.getElementById('tr-width-slider'),
            br: document.getElementById('br-width-slider'),
            bl: document.getElementById('bl-width-slider')
        },

        angleControls: {
            tl: document.getElementById('tl-angle-control'),
            tr: document.getElementById('tr-angle-control'),
            br: document.getElementById('br-angle-control'),
            bl: document.getElementById('bl-angle-control')
        },

        angleSliders: {
            tl: document.getElementById('tl-angle-slider'),
            tr: document.getElementById('tr-angle-slider'),
            br: document.getElementById('br-angle-slider'),
            bl: document.getElementById('bl-angle-slider')
        },

        // Trapezoid controls
        trapSliders: {
            top: document.getElementById('top-trap-slider'),
            bottom: document.getElementById('bottom-trap-slider')
        },

        trapWidthControls: {
            top: document.getElementById('top-trap-width-control'),
            bottom: document.getElementById('bottom-trap-width-control')
        },

        trapWidthSliders: {
            top: document.getElementById('top-trap-width-slider'),
            bottom: document.getElementById('bottom-trap-width-slider')
        },

        // Smoothness controls
        smoothnessSlider: document.getElementById('smoothness-slider'),
        smoothnessSliderPolygon: document.getElementById('smoothness-slider-polygon'),
        radiusSlider: document.getElementById('radius-slider'),
        radiusSliderPolygon: document.getElementById('radius-slider-polygon'),

        // Polygon controls
        clearPointsBtn: document.getElementById('clear-points'),
        undoPointBtn: document.getElementById('undo-point')
    };
}