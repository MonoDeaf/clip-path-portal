import { state } from './state.js';
import { dom } from './domElements.js';
import { smoothPoints } from './smoothing.js';

export function updateClipPath() {
    let clipPath = 'none';

    if (state.mode === 'corners') {
        clipPath = generateCornerClipPath();
    } else if (state.mode === 'shapes') {
        clipPath = generateShapesClipPath();
    }

    dom.previewElement.style.clipPath = clipPath;
    dom.cssCodeElement.textContent = `clip-path: ${clipPath};`;
}

function generateCornerClipPath() {
    const { tl, tr, br, bl } = state.corners;
    const { top: topTrap, bottom: bottomTrap } = state.trapezoids;

    const hasIndents = Object.values(state.indentations).some(arr => arr.length > 0);
    if (tl === 0 && tr === 0 && br === 0 && bl === 0 && topTrap === 0 && bottomTrap === 0 && !hasIndents) {
        return 'none';
    }

    const points = [];

    if (state.inverted.tl && tl > 0) {
        const width = state.widths.tl;
        if (state.edgeTypes.tl === 'hard') {
            points.push({ x: width, y: 0 });
        } else { // angled
            const angleRad = ((90 - state.angles.tl) * Math.PI) / 180;
            const horizontalOffset = angleRad === 0 ? 0 : tl / Math.tan(angleRad);
            points.push({ x: width + horizontalOffset, y: 0 });
        }
    } else {
        points.push({ x: tl, y: 0 });
    }

    // Top Edge Indents
    state.indentations.top.sort((a, b) => a - b).forEach(pos => {
        const depth = state.indentationDepths.top;
        const halfWidth = state.indentationWidths.top / 2;
        points.push({ x: pos - halfWidth, y: 0 });
        points.push({ x: pos - halfWidth, y: depth });
        points.push({ x: pos + halfWidth, y: depth });
        points.push({ x: pos + halfWidth, y: 0 });
    });

    // Top trapezoid
    if (topTrap > 0) {
        const width = state.trapezoidWidths.top;
        const depth = topTrap * 0.6;
        const inset = topTrap * 0.3;

        points.push({ x: 50 - width, y: 0 });
        points.push({ x: 50 - width + inset, y: depth });
        points.push({ x: 50 + width - inset, y: depth });
        points.push({ x: 50 + width, y: 0 });
    }

    // Top-right corner
    if (state.inverted.tr && tr > 0) {
        const width = state.widths.tr;
        if (state.edgeTypes.tr === 'hard') {
            points.push({ x: 100 - width, y: 0 });
        } else { // angled
            const angleRad = ((90 - state.angles.tr) * Math.PI) / 180;
            const horizontalOffset = angleRad === 0 ? 0 : tr / Math.tan(angleRad);
            points.push({ x: 100 - width - horizontalOffset, y: 0 });
        }
    } else {
        points.push({ x: 100 - tr, y: 0 });
    }

    // Right side top
    if (state.inverted.tr && tr > 0) {
        const width = state.widths.tr;
        if (state.edgeTypes.tr === 'hard') {
            points.push({ x: 100 - width, y: tr });
        } else { // angled
            points.push({ x: 100 - width, y: tr });
        }
    }
    points.push({ x: 100, y: tr });

    // Right Edge Indents
    state.indentations.right.sort((a, b) => a - b).forEach(pos => {
        const depth = state.indentationDepths.right;
        const halfWidth = state.indentationWidths.right / 2;
        points.push({ x: 100, y: pos - halfWidth });
        points.push({ x: 100 - depth, y: pos - halfWidth });
        points.push({ x: 100 - depth, y: pos + halfWidth });
        points.push({ x: 100, y: pos + halfWidth });
    });

    // Bottom-right corner
    if (state.inverted.br && br > 0) {
        const width = state.widths.br;
        if (state.edgeTypes.br === 'hard') {
            points.push({ x: 100, y: 100 - br });
            points.push({ x: 100 - width, y: 100 - br });
        } else { // angled
            const angleRad = ((90 - state.angles.br) * Math.PI) / 180;
            const horizontalOffset = angleRad === 0 ? 0 : br / Math.tan(angleRad);
            points.push({ x: 100, y: 100 - br - horizontalOffset });
        }
    } else {
        points.push({ x: 100, y: 100 - br });
    }

    // Bottom-right invert point
    if (state.inverted.br && br > 0) {
        const width = state.widths.br;
        if (state.edgeTypes.br === 'hard') {
            points.push({ x: 100 - width, y: 100 });
        } else { // angled
            points.push({ x: 100 - width, y: 100 - br });
        }
    }

    // Bottom-right base
    if (state.inverted.br && br > 0) {
        const width = state.widths.br;
        if (state.edgeTypes.br === 'angled') {
            const angleRad = ((90 - state.angles.br) * Math.PI) / 180;
            const horizontalOffset = angleRad === 0 ? 0 : br / Math.tan(angleRad);
            points.push({ x: 100 - width - horizontalOffset, y: 100 });
        }
    } else {
        points.push({ x: 100 - br, y: 100 });
    }

    // Bottom Edge Indents
    state.indentations.bottom.sort((a, b) => b - a).forEach(pos => {
        const depth = state.indentationDepths.bottom;
        const halfWidth = state.indentationWidths.bottom / 2;
        points.push({ x: pos + halfWidth, y: 100 });
        points.push({ x: pos + halfWidth, y: 100 - depth });
        points.push({ x: pos - halfWidth, y: 100 - depth });
        points.push({ x: pos - halfWidth, y: 100 });
    });

    // Bottom trapezoid
    if (bottomTrap > 0) {
        const width = state.trapezoidWidths.bottom;
        const depth = bottomTrap * 0.6;
        const inset = bottomTrap * 0.3;

        points.push({ x: 50 + width, y: 100 });
        points.push({ x: 50 + width - inset, y: 100 - depth });
        points.push({ x: 50 - width + inset, y: 100 - depth });
        points.push({ x: 50 - width, y: 100 });
    }

    // Bottom-left corner
    if (state.inverted.bl && bl > 0) {
        const width = state.widths.bl;
        if (state.edgeTypes.bl === 'hard') {
            points.push({ x: width, y: 100 });
        } else { // angled
            const angleRad = ((90 - state.angles.bl) * Math.PI) / 180;
            const horizontalOffset = angleRad === 0 ? 0 : bl / Math.tan(angleRad);
            points.push({ x: width + horizontalOffset, y: 100 });
        }
    } else {
        points.push({ x: bl, y: 100 });
    }

    // Bottom-left invert point
    if (state.inverted.bl && bl > 0) {
        const width = state.widths.bl;
        if (state.edgeTypes.bl === 'hard') {
            points.push({ x: width, y: 100 - bl });
        } else { // angled
            points.push({ x: width, y: 100 - bl });
        }
    }
    points.push({ x: 0, y: 100 - bl });

    // Left Edge Indents
    state.indentations.left.sort((a, b) => b - a).forEach(pos => {
        const depth = state.indentationDepths.left;
        const halfWidth = state.indentationWidths.left / 2;
        points.push({ x: 0, y: pos + halfWidth });
        points.push({ x: depth, y: pos + halfWidth });
        points.push({ x: depth, y: pos - halfWidth });
        points.push({ x: 0, y: pos - halfWidth });
    });

    // Left side
    points.push({ x: 0, y: tl });

    // Top-left invert point
    if (state.inverted.tl && tl > 0) {
        const width = state.widths.tl;
        if (state.edgeTypes.tl === 'hard') {
            points.push({ x: width, y: tl });
        } else { // angled
            points.push({ x: width, y: tl });
        }
    }

    const smoothedPoints = smoothPoints(points);
    return `polygon(${smoothedPoints.map(p => `${p.x}% ${p.y}%`).join(', ')})`;
}

function generateShapesClipPath() {
    if (state.polygonPoints.length >= 3) {
        const smoothedPoints = smoothPoints(state.polygonPoints);
        return `polygon(${smoothedPoints.map(p => `${p.x}% ${p.y}%`).join(', ')})`;
    }
    return 'none';
}