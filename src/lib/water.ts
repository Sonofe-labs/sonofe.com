// 일렁이는 바다. 수면에 비친 해를 캔버스에 실시간으로 그립니다(이미지·영상 파일 없음).
export type WaterOptions = {
    /** 캔버스 해상도 */
    w: number;
    h: number;
    /** 물결 속도. 작을수록 잔잔합니다. */
    speed: number;
    /** 해 기둥의 가로 위치(0~1)와 폭 */
    cx: number;
    hw0: number;
    hw1: number;
    /** 흔들림과 물결 마루의 밝기 */
    wob: number;
    crest: number;
    /** 수평선 쪽, 앞쪽, 해의 색(RGB) */
    top: [number, number, number];
    bot: [number, number, number];
    sun: [number, number, number];
};

export function water(canvas: HTMLCanvasElement, o: WaterOptions) {
    const context = canvas.getContext("2d");
    if (!context) {
        return;
    }
    const W = o.w;
    const H = o.h;
    canvas.width = W;
    canvas.height = H;
    const image = context.createImageData(W, H);
    const px = image.data;

    const draw = (seconds: number) => {
        const t = seconds * o.speed;
        let k = 0;
        for (let y = 0; y < H; y++) {
            // v: 0=수평선, 1=앞쪽
            const v = (y + 0.5) / H;
            const yy = 1 / (v + 0.2);
            const hw = o.hw0 + v * o.hw1;
            const far = 0.4 + v;
            const r0 = o.top[0] + (o.bot[0] - o.top[0]) * v;
            const g0 = o.top[1] + (o.bot[1] - o.top[1]) * v;
            const b0 = o.top[2] + (o.bot[2] - o.top[2]) * v;
            for (let x = 0; x < W; x++) {
                const u = (x + 0.5) / W;
                const n =
                    Math.sin(yy * 9 + t * 1.3 + Math.sin(u * 7 + t * 0.6) * 1.5) * 0.5 +
                    Math.sin(yy * 17 - t * 1.9 + u * 11) * 0.3 +
                    Math.sin(yy * 31 + t * 2.6 + u * 23) * 0.2;
                // 해 기둥: 물결에 따라 좌우로 흔들립니다
                const dx = u - o.cx + n * o.wob * far;
                const column = Math.exp(-(dx * dx) / (hw * hw));
                // 잔물결이 반사를 끊어 줍니다
                const ripple = Math.sin(yy * 22 + t * 1.7 + Math.sin(u * 9 + t * 0.8) * 2);
                const light = Math.min(1, column * (0.34 + 0.72 * Math.max(0, ripple)));
                const crest = n > 0 ? n * o.crest : 0;
                px[k++] = r0 + (o.sun[0] - r0) * light + 255 * crest;
                px[k++] = g0 + (o.sun[1] - g0) * light + 235 * crest;
                px[k++] = b0 + (o.sun[2] - b0) * light + 255 * crest;
                px[k++] = 255;
            }
        }
        context.putImageData(image, 0, 0);
    };

    draw(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // 화면에 보일 때만 약 30fps로 그립니다
    let visible = false;
    let last = 0;
    const loop = (ms: number) => {
        if (!visible) {
            return;
        }
        if (ms - last > 33) {
            last = ms;
            draw(ms / 1000);
        }
        requestAnimationFrame(loop);
    };
    new IntersectionObserver(([entry]) => {
        const was = visible;
        visible = entry.isIntersecting;
        if (visible && !was) {
            requestAnimationFrame(loop);
        }
    }).observe(canvas);
}
