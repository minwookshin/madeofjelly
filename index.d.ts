import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, RefAttributes } from 'react'
export interface JellyHandle { play(): void; reset(): void }
export interface JellyProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'|'dangerouslySetInnerHTML'|'color'> {
 color?: string
 size?: number
 speed?: number
 trigger?: 'click'|'hover'|'manual'
 sound?: 'off'|'soft'|'crisp'
 cutout?: boolean
}
export type JellyIcon = ForwardRefExoticComponent<JellyProps & RefAttributes<JellyHandle>>
export declare const JellyReply: JellyIcon
export declare const JellyRepost: JellyIcon
export declare const JellyLike: JellyIcon
export declare const JellyViews: JellyIcon
export declare const JellyBookmark: JellyIcon
export declare const JellyShare: JellyIcon
export declare const JellyBell: JellyIcon
export declare const JellyCamera: JellyIcon
export declare const JellyMail: JellyIcon
export declare const JellyLock: JellyIcon
export declare const JellyMusic: JellyIcon
export declare const JellyTimer: JellyIcon
export declare const JellyCloud: JellyIcon
export declare const JellySun: JellyIcon
export declare const JellyMoon: JellyIcon
export declare const JellyHome: JellyIcon
export declare const JellySearch: JellyIcon
export declare const JellySettings: JellyIcon
export declare const JellyFolder: JellyIcon
export declare const JellyDownload: JellyIcon
export declare const JellyTrash: JellyIcon
export declare const JellyCalendar: JellyIcon
export declare const JellyLocation: JellyIcon
export declare const JellyStar: JellyIcon
export declare const JellyCart: JellyIcon
export declare const JellyWallet: JellyIcon
export declare const JellyGift: JellyIcon
export declare const JellyPlay: JellyIcon
export declare const JellyVolume: JellyIcon
export declare const JellyMic: JellyIcon
export declare const JellyAgent: JellyIcon
export declare const JellySparkles: JellyIcon
export declare const JellyAttach: JellyIcon
export declare const JellySend: JellyIcon
export declare const JellyStop: JellyIcon
export declare const JellyRetry: JellyIcon
export declare const JellyCopy: JellyIcon
export declare const JellyEdit: JellyIcon
export declare const JellyFile: JellyIcon
export declare const JellyImage: JellyIcon
export declare const JellyGlobe: JellyIcon
export declare const JellyCode: JellyIcon
export declare const JellyTerminal: JellyIcon
export declare const JellyTools: JellyIcon
export declare const JellyBranch: JellyIcon
export declare const JellyCheck: JellyIcon
export declare const JellyUndo: JellyIcon
export declare const JellyPlus: JellyIcon
export declare const JellyUser: JellyIcon
export declare const JellyMore: JellyIcon
