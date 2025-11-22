import { state } from './state.js';

export function smoothPoints(points) {
    if ((state.smoothness === 0 && state.radius === 0) || points.length < 2) {
        return points;
    }

    const smoothed = [];
    const cornerRadius = Math.min(10, state.radius * 1.5);

    for (let i = 0; i < points.length; i++) {
        const current = points[i];
        const next = points[(i + 1) % points.length];

        const edgeX = next.x - current.x;
        const edgeY = next.y - current.y;
        const edgeLength = Math.sqrt(edgeX * edgeX + edgeY * edgeY);

        if (edgeLength < 0.1) {
            smoothed.push(current);
            continue;
        }

        const prev = points[(i - 1 + points.length) % points.length];
        const prevEdgeX = current.x - prev.x;
        const prevEdgeY = current.y - prev.y;
        const prevEdgeLength = Math.sqrt(prevEdgeX * prevEdgeX + prevEdgeY * prevEdgeY);

        const cornerDist = Math.min(cornerRadius, edgeLength / 4, prevEdgeLength / 4);

        if (cornerDist > 0.5) {
            const offsetRatio = cornerDist / edgeLength;
            const startX = current.x + edgeX * offsetRatio;
            const startY = current.y + edgeY * offsetRatio;

            const prevOffsetRatio = cornerDist / prevEdgeLength;
            const beforeX = current.x - prevEdgeX * prevOffsetRatio;
            const beforeY = current.y - prevEdgeY * prevOffsetRatio;

            const cornerSteps = Math.max(2, Math.floor(state.smoothness / 4) + Math.floor(state.radius / 2));
            for (let j = 0; j <= cornerSteps; j++) {
                const t = j / cornerSteps;
                const s = 1 - t;
                const x = s * s * beforeX + 2 * s * t * current.x + t * t * startX;
                const y = s * s * beforeY + 2 * s * t * current.y + t * t * startY;
                smoothed.push({ x, y });
            }

            const edgeSteps = Math.max(1, state.smoothness);
            const remainingEdgeX = next.x - startX;
            const remainingEdgeY = next.y - startY;

            for (let j = 1; j < edgeSteps; j++) {
                const t = j / edgeSteps;
                const x = startX + remainingEdgeX * t;
                const y = startY + remainingEdgeY * t;
                smoothed.push({ x, y });
            }
        } else {
            smoothed.push(current);

            const edgeSteps = Math.max(1, state.smoothness);
            for (let j = 1; j < edgeSteps; j++) {
                const t = j / edgeSteps;
                const x = current.x + edgeX * t;
                const y = current.y + edgeY * t;
                smoothed.push({ x, y });
            }
        }
    }

    return smoothed;
}