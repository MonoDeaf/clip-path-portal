export const state = {
    mode: 'corners',
    corners: { tl: 0, tr: 0, br: 0, bl: 0 },
    inverted: { tl: false, tr: false, br: false, bl: false },
    widths: { tl: 10, tr: 10, br: 10, bl: 10 },
    edgeTypes: { tl: 'hard', tr: 'hard', br: 'hard', bl: 'hard' },
    angles: { tl: 45, tr: 45, br: 45, bl: 45 },
    trapezoids: { top: 0, bottom: 0 },
    trapezoidWidths: { top: 30, bottom: 30 },
    polygonPoints: [{x: 0, y: 0}, {x: 100, y: 0}, {x: 100, y: 100}, {x: 0, y: 100}],
    selectedShape: 'standard',
    customSvgPath: '',
    pathViewbox: 24,
    gridSize: 10,
    smoothness: 0,
    radius: 0,
    indentations: {
        top: [],
        right: [],
        bottom: [],
        left: []
    },
    indentationDepths: {
        top: 8,
        right: 8,
        bottom: 8,
        left: 8
    },
    indentationWidths: {
        top: 10,
        right: 10,
        bottom: 10,
        left: 10
    }
};

