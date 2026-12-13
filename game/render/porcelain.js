// Cut-paper studies for the five silhouettes, painted on one 240 unit grid.
const ink='#142f56',blue='#2759a0',white='#fff9df',red='#cc3c21',gold='#ffbc38',ice='#9cdad9';
const path=(d,fill=ink,line='none',w=3)=>`<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}"/>`;
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fire=path('M0 0Q-28 -16 -10 -48L-6 -26Q8 -44 3 -68Q35 -37 14 -10L24 -21Q22 -3 0 0',red,ink)+path('M0 -3Q-12 -18 2 -32L3 -22L11 -33Q13 -12 0 -3',gold);
function paint(d,x,y,k=1,a=0){return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${d}</g>`}
function mirror(d){return d+`<g transform="translate(240 0) scale(-1 1)">${d}</g>`}
function hound(){return paint(fire,187,132,1.46,34)+
 path('M17 144L40 111L63 98L53 55L94 79L115 55L114 96L166 103L200 128L209 183L234 204L193 203L176 167L159 194L175 205L133 205L148 159L104 171L80 203L39 204L55 188L65 156L36 166Z')+
 path('M94 98L134 78L127 97L171 85L151 112L186 106L149 137L108 120L87 145L69 127Z',red,ink)+
 path('M84 109L142 91L108 111L145 105L123 123Z',gold)+
 path('M35 137L60 114L84 117L63 149L46 156L55 144Z',white)+path('M46 119L72 110L60 123Z',gold)+
 path('M71 186L81 161L99 155M182 139L201 168L194 185', 'none',gold,4)+circle(103,147,11,gold)+circle(103,147,6,red)}
function golem(){return mirror(path('M119 55L82 58L69 78L38 76L17 111L24 133L7 158L13 197L50 198L66 157L61 135L80 143L65 179L51 210L102 210L120 170Z',blue,ink,7)+
 path('M30 108L47 84L79 94L60 124Z M23 151L48 143L46 170L16 178Z M81 163L104 175L95 197L65 200Z',ice,ink)+path('M46 89L43 105L58 110L51 124M31 144L38 164L24 180L31 195','none',gold,5))+
 path('M64 77L120 57L176 77L154 152L120 173L84 152Z',ink)+path('M80 49L99 25L149 32L158 69L123 90L83 74Z',white,ink,6)+path('M84 50L147 54L119 68L95 63Z',red,ink)+circle(120,121,34,red)+circle(120,121,26,ink)+paint(fire,120,143,.75)}
function sentinel(boss){return (boss?mirror(path('M116 18Q76 1 25 13L48 39L8 38L38 70L10 75L87 110Z',gold,ink,5)+path('M30 18L97 90L35 50L87 93L30 78L74 98',red)):circle(120,74,60,blue))+mirror(
 path('M122 73L74 81L27 56L48 111L72 130L44 189L17 207L113 198L125 116Z',boss?ink:white,ink,6)+
 path('M100 99L53 80L72 108L94 118L61 176L111 143Z',boss?red:blue)+
 path('M57 191L102 163L88 186L110 178M70 84L83 101L105 106','none',gold,5)+
 path('M56 106L35 108L19 142L30 160L64 153L78 121Z',white,ink,6)+circle(47,133,16,blue)+circle(47,133,9,gold))+
 path('M90 43L120 27L150 43L144 86L120 106L96 86Z',white,ink,6)+
 path('M80 28L104 44L120 8L136 44L160 28L147 60H93Z',gold,ink,5)+path('M94 63L118 73L146 63L136 79L121 75L104 79Z',red)+path('M120 113L141 142L120 224L99 142Z',boss?red:blue,ink,5)+path('M120 126L130 146L120 177L110 146Z',gold)}
function hero(){return path('M112 64Q41 96 11 53Q22 95 64 101L26 111L105 110Z',red,ink)+
 path('M100 69L73 91L70 127L20 192L57 187L44 207L99 199L115 159L154 202L190 201L168 187L139 119L184 129L199 87L175 78L158 100L133 84L141 45L103 38Z')+
 path('M87 78L130 80L111 125L58 169L78 123L65 106Z M122 121L132 94L165 182L134 166Z',white,ink)+
 path('M99 82L114 95L90 128L53 164L79 119L71 102Z M140 104L157 115L179 88L163 127L136 122Z',blue)+
 path('M67 138L108 117L140 120L123 131L77 158Z',red)+path('M75 145L120 123L133 129L158 174M97 92L107 99L92 119', 'none',gold,4)+
 path('M35 59L104 19L118 20L178 49Q89 71 35 59Z',white,ink,6)+path('M46 54L117 25L149 44L90 39Z',blue)+path('M85 68L145 56L133 67L105 74Z',gold)+
 paint(fire,193,86,1.12,12)+path('M164 79Q195 89 221 76Q204 103 186 98Z',gold,ink,5)}
export function portrait(id){return `<svg viewBox="0 0 240 228" stroke-linejoin="round">${[hound,golem,()=>sentinel(false),()=>sentinel(true),hero][id]()}</svg>`}
export function miniature(school){
 const motif={forge:paint(fire,80,106,1.3,15),kilnfire:paint(fire,45,94,.8,-23)+paint(fire,108,91,.9,24)+paint(fire,77,110,1.4),
 quench:path('M5 86Q38 92 56 44Q88 0 121 52Q75 29 82 72Q105 95 150 61Q117 124 5 86',ice,white,5)+circle(64,31,6,white),
 kintsugi:path('M48 24H111L98 43Q145 83 101 103H59Q18 83 62 43Z',white,blue,5)+path('M89 24L72 54L87 77L68 104M86 77L114 65','none','#cd8020',6),
 shatter:path('M19 90L68 20L61 75Z M71 62L133 22L95 87Z M83 99L132 69L122 100Z',white,gold,3),
 temper:path('M18 81Q70 114 119 32Q130 76 62 91L118 102Q75 114 18 81',gold,white)+paint(fire,62,78,.78,-25)};
 return `<svg viewBox="0 0 160 120">${circle(80,61,48,blue)}${circle(80,61,43,ink)}${path('M0 72Q46 50 160 76M0 84Q64 60 160 94','none',blue,4)}${motif[school]}</svg>`;
}
