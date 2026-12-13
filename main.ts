import {cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildDossier} from './vendor/makefun-game.ts';

const root=fileURLToPath(new URL('.',import.meta.url));
const output=process.env.MAKEFUN_OUTPUT_DIR || '/output';
const sequence=['01-combat-cover.png','02-overheat-consequence.png','03-chamber-map.png','04-victory-summary.png'];
function checkEvidence(){
 const folder=join(root,'screenshots');
 const images=readdirSync(folder).sort();
 if(JSON.stringify(images)!==JSON.stringify(sequence))throw Error('Expected four ordered Kilnbound frames');
 const shots=JSON.parse(readFileSync(join(root,'shots.json'),'utf8'));
 if(shots.length!==4)throw Error('Incomplete route');
 for(const [i,name] of images.entries()){
  const bytes=readFileSync(join(folder,name));
  if(shots[i].name!==name||!shots[i].query.startsWith('?seed=')||!shots[i].actions.length)throw Error('Replay missing: '+name);
  if(bytes.length>262144||bytes.length<33||bytes.toString('hex',0,8)!=='89504e470d0a1a0a'||bytes.toString('ascii',12,16)!=='IHDR'||bytes.toString('ascii',bytes.length-8,bytes.length-4)!=='IEND')throw Error('Invalid PNG: '+name);
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
  if(width>1280||height<480||width*5!==height*8)throw Error('Expected 16:10 landscape: '+name);
 }
}
checkEvidence();
mkdirSync(output,{recursive:true});
for(const name of ['game','screenshots'])cpSync(join(root,name),join(output,name),{recursive:true});
const dossier=buildDossier(output,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000});
if(Buffer.byteLength(dossier)>1572864)throw Error('Dossier exceeds 1.5 MiB');
writeFileSync(join(output,'dossier.json'),dossier);
