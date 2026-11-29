import type { ToolDef } from "./types.ts";

export function makeEmojiStamp(text: string): ToolDef {
  return {
    label: `Custom ${text}`,
    kind: "stamp",
    size: 60,
    rotatable: true,
    draw: (ctx, size) => {
      ctx.save();
      ctx.font = `${size}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 0, 0);
      ctx.restore();
    },
  };
}

export function loadImageStamp(url: string, label: string): Promise<ToolDef> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () =>
      resolve({
        label,
        kind: "stamp",
        rotatable: true,
        size: 60,
        draw: (ctx, size) => {
          const scale = size / Math.max(img.width, img.height);
          const w = img.width * scale;
          const h = img.height * scale;
          ctx.drawImage(img, -w / 2, -h / 2, w, h);
        },
      });
    img.onerror = () => reject(new Error("Image failed to load"));
    img.src = url;
  });
}

export function isImageSource(input: string): boolean {
  return /^(https?:\/\/|data:image\/)/i.test(input);
}
