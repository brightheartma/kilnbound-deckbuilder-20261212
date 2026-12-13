let ctx;
export let muted=false;
export function toggle(){muted=!muted;if(!muted)sound('deal')}
export function sound(kind){
 if(muted||!window.AudioContext)return;
 ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume();
 const t=ctx.currentTime;
 function note(hz,to,length,volume,delay=0){
  const osc=ctx.createOscillator(),amp=ctx.createGain(),at=t+delay;
  osc.frequency.setValueAtTime(hz,at);osc.frequency.exponentialRampToValueAtTime(to,at+length);
  amp.gain.setValueAtTime(.0001,at);amp.gain.linearRampToValueAtTime(volume,at+.005);amp.gain.exponentialRampToValueAtTime(.0001,at+length);
  osc.connect(amp).connect(ctx.destination);osc.start(at);osc.stop(at+length);
 }
 function hiss(duration,frequency){
  const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),arr=buffer.getChannelData(0);
  for(let i=0;i<arr.length;i++)arr[i]=(Math.random()-.5)*.38*(1-i/arr.length)**2;
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=frequency;
  src.buffer=buffer;src.connect(filter).connect(ctx.destination);src.start(t);
 }
 if(kind==='deal'){hiss(.12,2200);note(420,810,.08,.04);}
 if(kind==='forge'){note(152,43,.16,.32);note(876,820,.47,.13);note(1721,1580,.31,.08);hiss(.13,4100);}
 if(kind==='quench'){hiss(.77,5400);note(412,930,.55,.12);}
 if(kind==='crack'){note(135,32,.8,.32);hiss(.44,960);[2190,1520,2740,3200].forEach((n,i)=>note(n,n*.7,.23,.09,i*.036));}
}
