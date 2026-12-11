import '@fontsource/prompt/400.css';
import '@fontsource/prompt/600.css';
import '@fontsource/prompt/800.css';
import {interpolate, Easing} from 'remotion';

export const FONT = "'Prompt', sans-serif";
export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);
export const ease = (frame: number, fromSec: number, toSec: number, from = 0, to = 1) =>
  interpolate(frame, [sec(fromSec), sec(toSec)], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
export const graphemes = (text: string): string[] =>
  Array.from(new Intl.Segmenter('th', {granularity: 'grapheme'}).segment(text), (s) => s.segment);
