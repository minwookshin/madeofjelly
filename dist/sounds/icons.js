import { playSoftTap } from './soft-tap.js'
import { playButtonPress } from './press.js'
import { playButtonRelease } from './release.js'
import { playStepperTick } from './tick.js'
import { playHeartPop } from './pop.js'
import { playJellySquish } from './squish.js'
import { playStarBounce } from './bounce.js'
import { playDropIn } from './plop.js'
import { playToggleOn } from './on.js'
import { playToggleOff } from './off.js'
import { playLockSnap } from './snap.js'
import { playViewSwitch } from './switch.js'
import { playSuccess } from './success.js'
import { playError } from './error.js'
import { playWarning } from './warning.js'
import { playTaskComplete } from './complete.js'
import { playSwipe } from './swipe.js'
import { playSlide } from './slide.js'
import { playExpand } from './expand.js'
import { playCollapse } from './collapse.js'
import { playThinking } from './thinking.js'
import { playGenerate } from './generate.js'
import { playMessageIn } from './receive.js'
import { playAIFinished } from './finish.js'
// Offsets in ms from the start of the icon motion, before audio output latency.
const scores = [
 ['pop',29,'Like ThumbsUp Mention Info'],
 ['squish',25,'HeartPulse Sticker Gem Bug Cart Ticket'],
 ['pop',52,'Emoji PartyPopper'],
 ['bounce',49,'Star Medal Gift'],
 ['generate',38,'Trophy Sparkles Sun ReadAloud'],
 ['pop',39,'Target Radio Eye Search Contact Battery'],
 ['pop',32,'Cookie Palette'],
 ['squish',35,'Coffee Puzzle Flame ShoppingBag'],
 ['plop',37,'Pin Location Bookmark Paintbrush Map Moon Package Rain'],
 ['plop',32,'Attach Pipette Tag Coin Help Memory'],
 ['receive',29,'Bell Mail Inbox Phone Alarm'],
 ['receive',46,'Announce Reply VideoCall'],
 ['release',24,'Send Share ScheduleSend Forward Plane Navigation Rocket Invite'],
 ['swipe',18,'Repost Rotate Shuffle Swap Parallel Strikethrough Rewrite'],
 ['release',23,'Undo Redo SwitchCamera SwitchAccount ZoomOut Eraser Upload LineChart Italic ArrowRight Trigger'],
 ['release',22,'Flip Branch'],
 ['slide',18,'Sort Sliders Temperature Timeline Ruler Rows SplitPane Indent Train Car Truck'],
 ['slide',13,'Volume DragHandle Board Stream ScanText Underline Globe'],
 ['tick',13,'Columns Password Calendar Timer Clock CalendarClock History Checklist NumberedList Settings Retry Priority Activity Trace TokenUsage Voice Barcode ScanQr Diff Compass'],
 ['switch',27,'AlignCenter Toggle Wifi Commit ChevronsUpDown Merge Tools Queue Sources Smartphone Playlist Thread'],
 ['expand',30,'Folder FolderOpen Expand NewChat More Cloud ExternalLink'],
 ['snap',24,'FolderPlus Copy Crop ShieldAlert Grid Enter CreditCard Coupon Report Fork'],
 ['expand',31,'Plus Menu PictureInPicture BotTeam Dashboard Layers Repository'],
 ['expand',26,'ZoomIn Presentation'],
 ['collapse',16,'Archive Minimize LogOut Disconnect'],
 ['collapse',24,'Trash Close Minus CircleX RemoveUser'],
 ['on',24,'Play Mic Record Bluetooth LogIn Connect'],
 ['soft-tap',24,'Pause Snooze Sandbox RunLog Transcribe Heading File User Context Quote Form Variable TemporaryChat'],
 ['press',18,'Stop Mute Block Watch Status Bold CodeReview Database ThumbsDown'],
 ['snap',27,'Camera Lock Key Clipboard Scissors Frame Checkpoint Guardrails Zip'],
 ['snap',26,'Link Command Fingerprint Code Assign Headphones'],
 ['success',46,'Check Approval Verified Test MarkRead Export'],
 ['complete',47,'Download Save Import Restore'],
 ['finish',54,'Milestone Evaluation GraduationCap'],
 ['warning',43,'Warning CircleAlert'],
 ['generate',48,'Wand Bolt Lightbulb Sprout'],
 ['complete',43,'ImageGenerate'],
 ['thinking',35,'Agent Reasoning Brain DeepResearch Loader Typing'],
 ['switch',31,'Filter Sidebar Chevron List Devices ScreenShare Handoff'],
 ['tick',18,'Table Calculator Terminal NextTrack Edit Monitor Plan Subtask'],
 ['press',10,'Keyboard Cursor Incognito Prompt Wallet Billing Bank'],
 ['soft-tap',16,'Type Laptop Captions StructuredOutput'],
 ['soft-tap',12,'Home Views Users Workspace Company Citation PenTool Briefcase Spreadsheet Accessibility'],
 ['slide',22,'CloudSync Gallery Network'],
 ['switch',32,'Translate Workflow PullRequest'],
 ['tick',14,'Hash HardDrive Server ToolCall'],
 ['expand',28,'Image Group Files Canvas PromptLibrary'],
 ['pop',43,'PieChart'],
 ['generate',36,'Music Model Summarize Knowledge Vector Webhook'],
]
const score=new Map()
for(const [slug,delay,names] of scores)for(const name of names.split(" "))score.set(name,{slug,delay})
// Rate follows gesture weight, keeping the user's selected sound take and volume.
const rate=new Map()
for(const [pitch,group] of [
 [.87,'Home Trash Block Close Stop Mute Bold ThumbsDown Folder Board Database Moon Ticket Server Laptop Cart Cookie Car Train Truck Bank Archive Minimize'],
 [.94,'User Enter Heading Search History Settings Plan Lock Terminal Sidebar Image Save Watch Cloud Workflow Monitor Gift Memory Headphones Star'],
 [1.08,'Calendar Copy Plus Mail Shuffle Radio Info Columns Like ArrowRight Lightbulb Coin Files Typing Phone Thread Edit File Trigger ReadAloud Grid Approval'],
 [1.14,'Mic Cursor Timer Status Tag Emoji ThumbsUp Bluetooth Camera Filter Sticker Export Gem Compass Bell Attach Sparkles Upload']
])for(const name of group.split(' '))rate.set(name,pitch)
const levels={swipe:.55,expand:.43,collapse:.43,slide:.44,snap:.43,thinking:.32,generate:.34,receive:.31,finish:.31,warning:.31,'soft-tap':.33}
function iconCue({name,reverse,elapsed=0,speed=1}){
 const {slug,delay}=score.get(name)??{slug:'soft-tap',delay:16}
 if(reverse)return [['Star','Like','Bookmark','Pin'].includes(name)?'plop':'press',0,.29,.9]
 return [slug,Math.max(0,delay/(Number(speed)||1)-elapsed),levels[slug]??.36,rate.get(name)??1]
}

const cues={'soft-tap': playSoftTap,'press': playButtonPress,'release': playButtonRelease,'tick': playStepperTick,'pop': playHeartPop,'squish': playJellySquish,'bounce': playStarBounce,'plop': playDropIn,'on': playToggleOn,'off': playToggleOff,'snap': playLockSnap,'switch': playViewSwitch,'success': playSuccess,'error': playError,'warning': playWarning,'complete': playTaskComplete,'swipe': playSwipe,'slide': playSlide,'expand': playExpand,'collapse': playCollapse,'thinking': playThinking,'generate': playGenerate,'receive': playMessageIn,'finish': playAIFinished}
export function playIconSound(name, options={}) {
 if (!score.has(name)) throw new RangeError('Unknown Jelly icon: '+name)
 const [slug,delayMs,level,speed]=iconCue({name,reverse:options.reverse,speed:options.speed})
 return cues[slug]({volume: level*(options.volume??1),speed,delayMs})
}
