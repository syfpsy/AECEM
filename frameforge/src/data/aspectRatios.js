export const ASPECT_RATIOS = [
  { label: '16:9 (Widescreen)', value: '16:9', width: 1920, height: 1080 },
  { label: '2.39:1 (Cinemascope)', value: '2.39:1', width: 1920, height: 803 },
  { label: '1.85:1 (Academy Flat)', value: '1.85:1', width: 1920, height: 1038 },
  { label: '4:3 (Classic TV)', value: '4:3', width: 1440, height: 1080 },
  { label: '1:1 (Square)', value: '1:1', width: 1080, height: 1080 },
  { label: '9:16 (Vertical)', value: '9:16', width: 1080, height: 1920 },
];

export const FPS_OPTIONS = [12, 24, 25, 30, 48, 60];

export function getCanvasSize(aspectRatio, maxWidth = 1920) {
  const ratio = ASPECT_RATIOS.find(r => r.value === aspectRatio) || ASPECT_RATIOS[0];
  const scale = maxWidth / ratio.width;
  return {
    width: Math.round(ratio.width * scale),
    height: Math.round(ratio.height * scale),
  };
}
