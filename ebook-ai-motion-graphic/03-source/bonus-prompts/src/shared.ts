import '@fontsource/prompt/400.css';
import '@fontsource/prompt/600.css';
import '@fontsource/prompt/800.css';
import {interpolate, Easing} from 'remotion';

export const FONT = "'Prompt', sans-serif";
export const NAVY = '#1B2A4E';
export const NAVY_DEEP = '#0F1830';
export const YELLOW = '#FFC20E';
export const WHITE = '#FFFFFF';

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

// ค่าระหว่าง 0–1 ตามช่วงเวลา (วินาที) พร้อม easing
export const progress = (frame: number, fromSec: number, toSec: number) =>
  interpolate(frame, [sec(fromSec), sec(toSec)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

// ตัดข้อความไทยเป็นตัวที่มองเห็น ไม่ให้สระ/วรรณยุกต์หลุด
export const graphemes = (text: string): string[] =>
  Array.from(new Intl.Segmenter('th', {granularity: 'grapheme'}).segment(text), (s) => s.segment);
