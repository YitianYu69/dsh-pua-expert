import { ExpertState } from './state.js';
import type { Context } from '@deepseek-ai/cordis';
import { Library } from './library.js';
export declare function installExpert(ctx: Context, signal: AbortSignal, saved: () => string, library?: Library): ExpertState;
