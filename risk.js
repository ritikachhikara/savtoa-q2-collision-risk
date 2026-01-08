class RiskAnalyzer {
    static analyze(own, target) {
        const rx = target.x - own.x;
        const ry = target.y - own.y;

        const rvx = target.vx - own.vx;
        const rvy = target.vy - own.vy;

        const vMagSq = rvx * rvx + rvy * rvy;
        if (vMagSq === 0) {
            return { risk: "Safe", cpa: Infinity, tcpa: Infinity };
        }

        const tcpa = - (rx * rvx + ry * rvy) / vMagSq;

        const cpaX = rx + rvx * tcpa;
        const cpaY = ry + rvy * tcpa;
        const cpaDist = magnitude(cpaX, cpaY);

        let risk = "Safe";
        if (cpaDist < 50 && tcpa > 0 && tcpa < 200) {
            risk = "Danger";
        } else if (cpaDist < 120) {
            risk = "Warning";
        }

        return {
            risk: risk,
            cpa: cpaDist.toFixed(1),
            tcpa: tcpa.toFixed(1)
        };
    }
}
