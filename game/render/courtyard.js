import {art} from '../core/assets.js';
function pavilion(x,y,k){return `<g transform="translate(${x} ${y}) scale(${k})">
 <path fill="#9fbcc1" d="M-118 0V-133H118V0Z"/><path stroke="#365c82" stroke-width="12" d="M-105 0V-123M-56 0V-140M56 0V-140M105 0V-140"/>
 <path fill="#234970" d="M-164 -153Q-120 -124 -15 -195L0 -216L15 -195Q110 -130 164 -153L116 -109H-116Z"/>
 <path fill="none" stroke="#658ead" stroke-width="7" d="M-138 -137Q-64 -135 0 -183Q70 -132 138 -137"/>
 <path fill="#a33423" d="M-118 -109H118V-98H-118ZM-16 -88H16V-16H-16Z"/>
 </g>`}
function pine(x,y,k){return `<g transform="translate(${x} ${y}) scale(${k})" fill="#254965">
 <path d="M-8 0L10 -96L-51 -151L22 -110L45 -174L30 -104L94 -134L24 -89L12 0Z"/>
 ${[[-47,-148,65],[45,-175,74],[101,-137,63],[2,-95,65]].map(([a,b,c])=>`<path transform="translate(${a} ${b})" d="M-${c} 7Q-54 -12 -34 -9Q-14 -34 6 -17Q46 -20 ${c} 5L28 4L44 13L-23 6L-17 14Z"/>`).join('')}</g>`}
export function landscape(map=false){
 const foot=map?610:365;
 return `<div class="back">${art(map?'bg_map':'bg_combat',`<svg viewBox="0 0 1200 750">
 <rect width="1200" height="750" fill="#faf5ea"/><circle cx="${map?986:466}" cy="${map?194:208}" r="${map?104:88}" fill="#f4bc65"/>
 <g transform="translate(0 ${foot})">
 <path fill="#d6e2df" d="M0 0V-214L97 -148L222 -252L286 -166L360 -198L437 -82L591 -192L685 -116L830 -270L924 -151L999 -192L1130 -110L1200 -170V0Z"/>
 <path fill="#adc6cd" d="M0 -186L160 -57L234 -183L210 -125L265 -163L347 -59L490 -108L549 -84L713 -175L701 -138L822 -229L764 -103L920 -157L1076 -56L1200 -232V0H0Z"/>
 <path fill="#faf5ea" d="M0 -122Q328 -75 513 -115T1200 -95Q720 -121 654 -76L860 -75Q412 -30 0 -122"/>
 ${pavilion(113,-13,.91)}${pavilion(1076,-3,1.13)}${pine(2,0,1.35)}${pine(1194,0,1.56)}${pine(832,-4,.56)}
 <path d="M0 -48H1200V-41H0ZM0 -21H1200V-11H0Z" fill="#617f90"/>
 ${Array.from({length:16},(_,i)=>`<path d="M${i*82} 0v-57" stroke="#435f79" stroke-width="10"/>`).join('')}
 <path fill="#ecdfc0" d="M0 0H1200V390H0Z"/>
 <path fill="none" stroke="#c3ad8b" stroke-width="2" d="M0 19H1200M0 58H1200M0 114H1200${Array.from({length:10},(_,i)=>`M${i*140} 0l${(i-4)*68} 162`).join('')}"/>
 </g></svg>`)}</div>`;
}
