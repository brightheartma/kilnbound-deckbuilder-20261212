// Read markers by their declared length. APP data and comments are not image frames.
export function dimensions(data:Buffer): [number,number] {
 const stop=data.length-2;
 if(stop<32||data.readUInt16BE(0)!==0xffd8||data.readUInt16BE(stop)!==0xffd9)throw Error('Incomplete JPEG');
 let shape:[number,number]|undefined;
 for(let pos=2;pos<stop;){
  if(data[pos]!==0xff)throw Error('Bad marker');
  while(pos<stop&&data[pos]===0xff)pos++;
  if(pos+3>stop)break;
  const marker=data[pos++],size=data.readUInt16BE(pos);
  if(size<2||pos+size>stop)throw Error('Bad marker length');
  if(marker===0xc0||marker===0xc1||marker===0xc2){
   if(shape||size<11||size!==8+3*data[pos+7]||data[pos+2]!==8)throw Error('Invalid JPEG frame');
   shape=[data.readUInt16BE(pos+5),data.readUInt16BE(pos+3)];
  }
  if(marker===0xda){
   if(!shape||size<8||pos+size>=stop)throw Error('Missing scan');
   return shape;
  }
  pos+=size;
 }
 throw Error('No JPEG frame and scan');
}
