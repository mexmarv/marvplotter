/* Run: node tools/test_studio.cjs. Never connects to a printer. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'studio/index.html'),'utf8');
const engine=html.match(/<script id="engine" type="text\/plain">([\s\S]*?)<\/script>/)[1];
const context={module:{exports:{}},console};vm.createContext(context);const vendor=html.match(/<script id="clipper" type="text\/plain">([\s\S]*?)<\/script>/)[1];vm.runInContext(vendor,context);context.ClipperLib=context.module.exports;vm.runInContext(engine,context);const {generatePaths,exportGcode,parseSVGPath,generateSVGPaths}=context.module.exports;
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

// Vector regression: no raster edge-tracing, no connections across SVG subpaths.
const svgSettings={...settings,drawWidth:120,drawHeight:120},identity=[1,0,0,1,0,0];
const vectorShape=(d,fill='ink',stroke='none',fillRule='nonzero')=>({tag:'path',d,fill,stroke,fillRule,matrix:identity});
const strokeSVG={width:120,height:120,shapes:[vectorShape('M10 20H100 M20 80Q60 20 100 80','none','ink')]};
let vector=generateSVGPaths({svg:strokeSVG,settings:svgSettings});assert.equal(vector.paths.length,2);
const dashedSVG={width:120,height:120,shapes:[{...vectorShape('M10 60H110','none','ink'),dash:[5,5],dashOffset:0}]};
assert.equal(generateSVGPaths({svg:dashedSVG,settings:svgSettings}).paths.length,10);
for(const shapes of [[vectorShape('M10 10H110V110H10Z M40 40H80V80H40Z','ink','none','evenodd')],[vectorShape('M10 10H110V110H10Z'),vectorShape('M40 40H80V80H40Z','white')]]){
 const r=generateSVGPaths({svg:{width:120,height:120,shapes},settings:svgSettings});
 for(const line of r.paths)if(line.length===2)for(let t=.1;t<1;t+=.1){const x=line[0][0]+t*(line[1][0]-line[0][0]),y=line[0][1]+t*(line[1][1]-line[0][1]);assert(!(x>40&&x<80&&y>40&&y<80));}
 assert(exportGcode(r).endsWith('M400\n'));
}
const curves=parseSVGPath('M0 0 C0 30 30 30 30 0 S60 -30 60 0 Q75 30 90 0 T120 0 A20 10 30 0 1 150 10');assert(curves[0].points.length>30);assert.throws(()=>parseSVGPath('L10 10'));assert.throws(()=>parseSVGPath('M0 0Lbad'));
const cleanSVG=fs.readFileSync(path.join(root,'studio/examples/Creality_Clean_Lines.svg'),'utf8'),vb=cleanSVG.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number),sourcePaths=[...cleanSVG.matchAll(/<path d="([^"]+)"/g)].map(m=>vectorShape(m[1],'none','ink'));
const clean=generateSVGPaths({svg:{minX:vb[0],minY:vb[1],width:vb[2],height:vb[3],shapes:sourcePaths},settings:{...svgSettings,drawHeight:120*vb[3]/vb[2]}});assert.equal(clean.paths.length,sourcePaths.length);
console.log('PASS: SVG centerlines, separate subpaths, curves/arcs, dashes, compound holes, white cutouts and original clean Creality vector paths.');
