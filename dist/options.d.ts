export interface JellyOptions {
 size?: number; speed?: number; trigger?: 'hover'|'manual'|'click';
 color?: string; endColor?: string; partColors?: Record<string,string | readonly [string,string]>;
 cutout?: boolean; sound?: 'off'|'soft'|'crisp'
}
export interface JellyHandle { play(): void; reset(): void }
export interface Controller extends JellyHandle { update(next: JellyOptions): void; destroy(): void }
