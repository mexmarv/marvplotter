/* Run: node tools/test_studio.cjs. Never connects to a printer. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'studio/index.html'),'utf8');
const engine=html.match(/<script id="engine" type="text\/plain">([\s\S]*?)<\/script>/)[1];
const context={module:{exports:{}},console};vm.createContext(context);vm.runInContext(engine,context);const {generatePaths,exportGcode}=context.module.exports;
const w=160,h=160,pixels=new Uint8ClampedArray(w*h*4);pixels.fill(255);
for(let y=15;y<145;y++)for(let x=15;x<145;x++){if(x>55&&x<105&&y>55&&y<105)continue;const i=(y*w+x)*4;pixels[i]=pixels[i+1]=pixels[i+2]=0;}
const settings={drawWidth:80,drawHeight:80,penWidth:.5,gap:.35,angle:45,threshold:180,mode:'both',invert:false};
for(const mode of ['outline','fill','both']){
 const r=generatePaths({width:w,height:h,pixels,settings:{...settings,mode}});assert(r.paths.length>0);
 if(mode==='outline')assert.equal(r.paths.length,2,'outer contour and white hole');
 else for(const p of r.paths)if(p.length===2)for(let t=.05;t<1;t+=.1){const x=p[0][0]+t*(p[1][0]-p[0][0]),y=p[0][1]+t*(p[1][1]-p[0][1]);assert(!(x>28&&x<52&&y>28&&y<52),'no hatch across the white hole');}
 const code=exportGcode(r);for(const l of code.split('\n')){if(!l||l.startsWith(';'))continue;assert(/^(G21|G90|G0|G1|M400)( |$)/.test(l));}
 assert(code.startsWith('; MarvPlotter'));assert(code.includes('G90\nG0 Z21 F180'));assert(code.endsWith('G0 Z21 F180\nM400\n'));console.log(`${mode}: ${r.paths.length} paths; white holes preserved`);
}
const white=new Uint8ClampedArray(w*h*4);white.fill(255);
for(const args of [{width:w,height:h,pixels:white,settings},{width:w,height:h,pixels,settings:{...settings,drawWidth:196}},{width:w,height:h,pixels,settings:{...settings,gap:0}},{width:w,height:h,pixels,settings:{...settings,penWidth:NaN}}])assert.throws(()=>generatePaths(args));
assert.throws(()=>exportGcode({width:195,height:244,paths:[[[0,0],[999,999]]]}));
for(const m of html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
console.log('PASS: all styles, hole preservation, initial/final lift, restricted commands, empty image, invalid settings, out-of-bounds export and inline script syntax.');
