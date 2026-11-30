import{A as e,Cr as t,Dr as n,G as r,Gn as i,It as a,J as o,L as s,Lt as c,Sr as l,Tt as u,W as d,Wt as f,Xt as p,k as m,l as h,lr as g,nr as _,qn as v,sr as y,st as ee,t as te,u as b,vr as ne,wr as x}from"./blocks-7iCq8ac7.js";var S=[1e3,2e3,4e3],C=15e3,w={retries:0},re={"models/ally_pistol.glb":`fe39b3eda2`,"models/ally_shotgun.glb":`c17e96613d`,"models/body_f.glb":`0a8af47919`,"models/body_m.glb":`b75f57ef8a`,"models/dress_f.glb":`02f2081e76`,"models/dress_m.glb":`1fe4e19421`,"models/gear_meds.glb":`6bb51a5f58`,"models/gear_packs.glb":`be03c15177`,"models/hero_doc.glb":`01156eaba1`,"models/hero_eagle.glb":`d07c3aecf0`,"models/hero_iron.glb":`00c60f9cd3`,"models/hero_wrench.glb":`5f4d8834de`,"models/merc_rifle.glb":`f28020f691`,"models/merc_smg.glb":`f8e62b7cec`,"models/merchant.glb":`2385124dcc`,"models/models.json":`83f7dddc3d`,"models/raider.glb":`0bb96ceea6`,"models/raider_boss.glb":`5d2ba01f76`,"models/raider_cap.glb":`0fd4118f10`,"models/survivor_autoshot.glb":`761d03539b`,"models/survivor_axe.glb":`197e249ba9`,"models/survivor_bat.glb":`8ee7c13c72`,"models/survivor_carbine.glb":`018038602a`,"models/survivor_crossbow.glb":`644384f89f`,"models/survivor_crowbar.glb":`5077e807e8`,"models/survivor_dbarrel.glb":`0813f89054`,"models/survivor_dmr.glb":`b92d802ba4`,"models/survivor_flamer.glb":`fd17f26522`,"models/survivor_launcher.glb":`93b0fed137`,"models/survivor_lmg.glb":`e4bbb122fc`,"models/survivor_machete.glb":`1df443e956`,"models/survivor_pistol.glb":`6239eea511`,"models/survivor_revolver.glb":`dc259079ae`,"models/survivor_rifle.glb":`caa9e9151b`,"models/survivor_shotgun.glb":`9cdbc8f86e`,"models/survivor_smg.glb":`946dad8f65`,"models/survivor_sniper.glb":`1d27ff98f7`,"models/zombie_bloater.glb":`e113228916`,"models/zombie_brute.glb":`4060707066`,"models/zombie_burner.glb":`561fa279d9`,"models/zombie_butcher.glb":`0bbf59845a`,"models/zombie_crawler.glb":`bde58643e5`,"models/zombie_incinerator.glb":`c9147f6ca1`,"models/zombie_mother.glb":`4fb2d887d6`,"models/zombie_office.glb":`408c6db076`,"models/zombie_police.glb":`14de470941`,"models/zombie_police_broken.glb":`5e822f7614`,"models/zombie_runner.glb":`d7e43f08e4`,"models/zombie_sergeant.glb":`dcb2a7530e`,"models/zombie_sheriff.glb":`7c28edc05e`,"models/zombie_sheriff_bare.glb":`95ff735ae0`,"models/zombie_soldier.glb":`0cd2aeb3b8`,"models/zombie_spitter.glb":`7fc7a589f9`,"models/zombie_walker.glb":`29b41a9343`,"models/zombie_woman.glb":`72dcf92dfb`,"models/zombie_worker.glb":`96539c7225`,"audio/AUDIO_SOURCES.md":`5d5538304b`,"audio/blast.m4a":`9dd8b198fc`,"audio/boss.m4a":`d256458695`,"audio/build.m4a":`dbb3f98b67`,"audio/craft-metal.m4a":`459f49dde9`,"audio/door.m4a":`192e47ad46`,"audio/events.m4a":`ca3aa196ba`,"audio/foley.m4a":`41aba46343`,"audio/gear.m4a":`7ee1f73238`,"audio/gun-autoshot.m4a":`1ffcabfc92`,"audio/gun-dmr.m4a":`955941bc5a`,"audio/gun-lmg.m4a":`1dfc11a53f`,"audio/gun-pistol.m4a":`b2a9f52937`,"audio/gun-revolver.m4a":`2e469ef1f5`,"audio/gun-rifle.m4a":`8cf19c0e3d`,"audio/gun-shotgun.m4a":`d9adeac784`,"audio/gun-smg.m4a":`52028acd93`,"audio/gun-sniper.m4a":`47bc5bbe54`,"audio/hatch.m4a":`1cffd015f0`,"audio/help-f-en.m4a":`9bb61e6301`,"audio/help-f-zh.m4a":`a910e2aa3c`,"audio/help-m-en.m4a":`3259a5d509`,"audio/help-m-zh.m4a":`60c674f979`,"audio/horror-ambience.m4a":`feaab5b245`,"audio/impacts.m4a":`6ec8fb667c`,"audio/intro-en.m4a":`14264ade93`,"audio/intro-zh.m4a":`bf70ac24fd`,"audio/loop-birds.m4a":`fc5a6f1fdd`,"audio/loop-car-alarm.m4a":`ca140e3d24`,"audio/loop-engine.m4a":`f9ea40fdf8`,"audio/loop-fire.m4a":`d474a883e4`,"audio/loop-generator.m4a":`d5193352bf`,"audio/loop-rain.m4a":`851082f67a`,"audio/loop-wind.m4a":`6d800cdecd`,"audio/mech.m4a":`b96a43b127`,"audio/melee.m4a":`99b959e540`,"audio/pack-pass.m4a":`f6b8fe4ebd`,"audio/pain.m4a":`705c87d41d`,"audio/plane-flyby.m4a":`4498110c83`,"audio/radio-called-en.m4a":`a9f73e9ae8`,"audio/radio-called-zh.m4a":`e18b373e4d`,"audio/radio-why-battery-en.m4a":`db5bec3da6`,"audio/radio-why-battery-zh.m4a":`32b6b2919c`,"audio/radio-why-codes-en.m4a":`e2561e014b`,"audio/radio-why-codes-zh.m4a":`339a7ff1e5`,"audio/radio-why-pilot-en.m4a":`97555c0f61`,"audio/radio-why-pilot-zh.m4a":`9900d90300`,"audio/radio-why-relay-en.m4a":`5c55639545`,"audio/radio-why-relay-zh.m4a":`fe3278416d`,"audio/radio-why-tower-en.m4a":`e3db2faf40`,"audio/radio-why-tower-zh.m4a":`3cea0b6c8f`,"audio/raider.m4a":`4a8716cc8b`,"audio/reloads.m4a":`1ea9f66673`,"audio/roofs.m4a":`8313033789`,"audio/search-rustle.m4a":`b929ed572d`,"audio/security-alarm.m4a":`88e469f69b`,"audio/stairs.m4a":`e5cd497fa9`,"audio/thunder.m4a":`a981977161`,"audio/ui.m4a":`118b62c235`,"audio/vehicle.m4a":`3a0183bf79`,"audio/voice.m4a":`bcc6b817f6`,"audio/wounds.m4a":`c22c13b84e`,"audio/zombie-death.m4a":`52c1ca136e`,"audio/zombie-moans.m4a":`ce82f324de`,"audio/zombie-steps.m4a":`2f56808477`,"audio/zombie-vox.m4a":`d745efefca`};function T(e){let t=/(?:^|\/)((?:models|audio)\/[^/?#]+)$/.exec(e),n=t&&re[t[1]];return n?`${e}?v=${n}`:e}var E=class extends Error{},ie=e=>e instanceof E;async function D(e){for(let t=0;;t++)try{return await e()}catch(e){if(e instanceof E||t>=S.length)throw e;w.retries++,await new Promise(e=>setTimeout(e,S[t]))}}function ae(e,t){return D(async()=>{let n=new AbortController,r=setTimeout(()=>n.abort(),C);try{let r=await fetch(T(e),{signal:n.signal});if(r.status>=400&&r.status<500)throw new E(`${e}: HTTP ${r.status}`);if(!r.ok)throw Error(`${e}: HTTP ${r.status}`);return await t(r)}finally{clearTimeout(r)}})}function O(e){return ae(e,e=>e.json())}function k(e,t=()=>{}){return D(async()=>{let n=new AbortController,r=setTimeout(()=>n.abort(),C),i=0;try{let a=await fetch(T(e),{signal:n.signal});if(a.status>=400&&a.status<500)throw new E(`${e}: HTTP ${a.status}`);if(!a.ok||!a.body)throw Error(`${e}: HTTP ${a.status}`);let o=[],s=a.body.getReader();for(;;){let{done:e,value:a}=await s.read();if(e)break;clearTimeout(r),r=setTimeout(()=>n.abort(),C),o.push(a),i+=a.length,t(a.length)}let c=new Uint8Array(i),l=0;for(let e of o)c.set(e,l),l+=e.length;return c}catch(e){throw t(-i),e}finally{clearTimeout(r)}})}function A(e){return D(()=>new Promise((t,n)=>{let r=new Image,i=setTimeout(()=>{r.onload=r.onerror=null,r.src=``,n(Error(`timed out loading ${e}`))},C);r.onload=()=>{clearTimeout(i),t(r)},r.onerror=()=>{clearTimeout(i),n(Error(`failed to load ${e}`))},r.src=e}))}var j=`pack-mx2q8c3d.json`,M=new Map,N=new Map,P=new Map,F=new Set,I=new Map,L=new Map;function R(e,t){let n=M.get(t);return n||(n=O(`${e}${t}`).then(e=>(I.set(t,e),e),()=>null),M.set(t,n)),n}async function z(e,t){let n=await R(e,j);if(!n)return null;let r=[];for(let i of t){let t=n.lists?.[i.slice(0,i.indexOf(`/`))],a=t?await R(e,t):n;if(!a)return null;let o=a.sheets[i]??a.pictures?.[i];o&&r.push({key:i,s:o,bin:a.bins[o.bin]})}return r}async function B(e,t,n){let r=[...new Map(t.map(e=>[e.bin.file,e.bin])).values()],i=r.reduce((e,t)=>e+t.bytes,0),a=()=>n?.(r.reduce((e,t)=>e+Math.min(t.bytes,P.get(t.file)??0),0),i);F.add(a),a();try{return new Map(await Promise.all(r.map(async t=>{let n=N.get(t.file);return n||(P.set(t.file,0),N.set(t.file,n=k(`${e}${t.file}`,e=>{P.set(t.file,(P.get(t.file)??0)+e);for(let e of F)e()})),n.then(e=>L.set(t.file,e),()=>N.delete(t.file))),[t.file,await n]})))}finally{F.delete(a)}}async function oe(e,t,n){let r=await R(e,j),i=await z(e,[...t,...Object.keys(r?.pictures??{})]);return i?(await B(e,V?i.filter(e=>!e.s.meta):i,n),!0):!1}var V=!1;function se(e){V=e&&!0}var H=[],U=null;function ce(){return V=!1,U=(U??Promise.resolve()).then(async()=>{for(;H.length;)await H.shift()().catch(e=>console.warn(`[art] a blank pack not painted`,e))})}var W=new Map,le=e=>ue(`./sprites/`,e);function ue(e,t){let n=W.get(t);if(n)return n;let r=t.replace(/\.png$/,``),i=I.get(j),a=i?.lists?.[r.slice(0,r.indexOf(`/`))],o=a?I.get(a):i,s=o?.sheets[r]??o?.pictures?.[r],c=s&&L.get(o.bins[s.bin].file);if(!c||typeof URL.createObjectURL!=`function`)return e+t;let l=URL.createObjectURL(new Blob([c.slice(s.at,s.at+s.len)],{type:`image/png`}));return W.set(t,l),l}async function G(e,t,n){let r=await z(e,t);if(!r)return null;let i=await B(e,r,n);return Promise.all(r.filter(e=>e.s.meta).map(async({key:e,s:t,bin:n})=>{let r=new Blob([i.get(n.file).slice(t.at,t.at+t.len)],{type:`image/png`});return{key:e,meta:t.meta,image:await de(r)}}))}async function de(e){if(typeof createImageBitmap==`function`)return createImageBitmap(e);let t=URL.createObjectURL(e);try{return await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>n(Error(`a packed sheet would not decode`)),r.src=t})}finally{URL.revokeObjectURL(t)}}var K=32,fe=16;async function pe(e,t,n=``,r){if(V){let r=await z(e,t).catch(()=>null);if(r&&V){let i=J(r.filter(e=>e.s.meta).map(e=>({key:e.key,meta:e.s.meta})),n),a=new Map;for(let e of i.cells){let t=h(new g(me()));t.needsUpdate=!0,a.set(e.cell,{texture:t,meta:e.meta,width:e.cols*e.cell,height:e.rows*e.cell})}return H.push(async()=>{let n=await G(e,t,()=>{});if(!n)throw Error(`the packed art is not to be had`);let r=new Map(n.map(e=>[e.key,e.image]));for(let e of i.cells){let t=a.get(e.cell).texture,n=await Y(e,r);t.dispose(),t.image=n,t.needsUpdate=!0}}),{sheets:a,entries:i.entries}}}return ge(await G(e,t,(e,t)=>r?.(e,t)).catch(()=>null)??await he(e,t,r),n)}var q=null;function me(){return q||(q=document.createElement(`canvas`),q.width=q.height=1),q}async function he(e,t,n){let r=0;n?.(0,t.length);let i=Array(t.length).fill(null),a=0;return await Promise.all(Array.from({length:Math.min(fe,t.length)},async()=>{for(;a<t.length;){let o=a++,s=`${e}${t[o]}`,c=await O(`${s}.json`).catch(e=>{if(!ie(e))throw e;return null});c&&(i[o]={key:t[o],meta:c,image:await A(`${s}.png`)}),n?.(++r,t.length)}})),i.filter(e=>e!==null)}function J(e,t){let n=new Map;for(let t of e){let[e,r]=t.meta.cell;if(e!==r)throw Error(`${t.key}: cells must be square`);n.has(e)||n.set(e,[]),n.get(e).push(t)}let r=[],i=new Map;for(let[e,a]of n){let n=a[0].meta.pivot;for(let e of a)if(e.meta.pivot[0]!==n[0]||e.meta.pivot[1]!==n[1])throw Error(`${e.key}: pivot ${e.meta.pivot} differs from ${a[0].key} (${n}); one pack needs one pivot`);let o=0,s=0,c=[];for(let e of a)o+e.meta.frames>K&&(o=0,s++),c.push({key:e.key,meta:e.meta,ox:o,oy:s*b.length}),o+=e.meta.frames;let l=s===0?o:K,u=(s+1)*b.length;for(let{key:n,meta:r,ox:a,oy:o}of c){let s=r.durations;i.set(n,{key:n,cell:e,batch:`${t}:${e}`,ox:a,oy:o,frames:r.frames,durations:s,total60:s.reduce((e,t)=>e+t,0),meta:r})}r.push({cell:e,cols:l,rows:u,meta:{...a[0].meta,frames:l},placed:c})}return{cells:r,entries:i}}async function Y(e,t){let n=document.createElement(`canvas`);n.width=e.cols*e.cell,n.height=e.rows*e.cell;let r=n.getContext(`2d`);r.imageSmoothingEnabled=!1;for(let{key:n,meta:i,ox:a,oy:o}of e.placed){let s=t.get(n);if(s){if(s.height!==e.cell*b.length||s.width!==e.cell*i.frames)throw Error(`${n}.png is ${s.width}x${s.height}, expected ${e.cell*i.frames}x${e.cell*b.length}`);r.drawImage(s,a*e.cell,o*e.cell)}}let i=typeof createImageBitmap==`function`?await createImageBitmap(n,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}).catch(()=>null):null;return i&&(n.width=n.height=0),i??n}async function ge(e,t){let n=J(e,t),r=new Map(e.map(e=>[e.key,e.image])),i=new Map;for(let e of n.cells){let t=h(new g(await Y(e,r)));t.needsUpdate=!0,i.set(e.cell,{texture:t,meta:e.meta,width:e.cols*e.cell,height:e.rows*e.cell})}return{sheets:i,entries:n.entries}}function _e(e,t){let n=t*60;for(let t=0;t<e.durations.length;t++)if(n-=e.durations[t],n<0)return X=1+n/e.durations[t],t;return X=0,e.frames-1}function ve(e,t){let n=t*60%e.total60;n<0&&(n+=e.total60);for(let t=0;t<e.durations.length;t++)if(n-=e.durations[t],n<0)return X=1+n/e.durations[t],t;return X=0,e.frames-1}var X=0;function ye(){X=0}function be(e){return e.total60/60}var Z=512,xe=1,Se=.7,Ce=class{texture;reach=new Float32Array(Z);half=new Uint16Array(Z);x=0;z=0;on=!1;constructor(){this.texture=new d(this.half,Z,1,i,ee),this.texture.wrapS=v,this.texture.magFilter=this.texture.minFilter=u,this.texture.needsUpdate=!0}update(e,t,n,i){this.x=t,this.z=n;let a=i.cone/2;for(let o=0;o<Z;o++){let s=(o+.5)/Z*Math.PI*2-Math.PI,c=Math.abs(s-i.aim)%(Math.PI*2);c>Math.PI&&(c=Math.PI*2-c);let l=Math.min(1,Math.max(0,(a-c)/.12+.5)),u=Math.min(48,i.sense+(i.view-i.sense)*l),d=we(e,t,n,Math.sin(s),Math.cos(s),u,xe+Math.round(i.up??0)),f=d<u?Math.min(48,d+Se):u;this.reach[o]=f,this.half[o]=r.toHalfFloat(f/48)}this.texture.needsUpdate=!0}sees(e,t,n=.3){if(!this.on)return!0;let r=e-this.x,i=t-this.z,a=Math.floor((Math.atan2(r,i)+Math.PI)/(Math.PI*2)*Z)%Z;return Math.hypot(r,i)<=this.reach[a]+n}};function we(e,t,n,r,i,a,o){let s=e.cellX(t),c=e.cellZ(n);if(e.get(s,o,c)!==0)return 0;let l=t-e.originX-s,u=n-e.originZ-c,d=r>0?1:-1,f=i>0?1:-1,p=r===0?1/0:Math.abs(1/r),m=i===0?1/0:Math.abs(1/i),h=r===0?1/0:(r>0?1-l:l)*p,g=i===0?1/0:(i>0?1-u:u)*m;for(;;){let t;if(h<g?(t=h,s+=d,h+=p):(t=g,c+=f,g+=m),t>=a)return a;let n=e.get(s,o,c);if(n!==0&&!(o>=Te&&(n===te.WindowDark||n===te.WindowLit)))return t}}var Te=4,Ee=`
uniform sampler2D uVision;
uniform vec4 uVisionAt; // the eyes' x, z; on (0 or 1); how much light is left out of sight
float sight(vec2 xz) {
  vec2 d = xz - uVisionAt.xy;
  float r = length(d);
  float u = atan(d.x, d.y) / 6.2831853 + 0.5;
  float reach = texture2D(uVision, vec2(u, 0.5)).r * ${48 .toFixed(1)};
  return mix(1.0, 1.0 - smoothstep(reach - 0.35, reach + 0.35, r), uVisionAt.z);
}
vec3 sightShade(vec3 col, vec2 xz) {
  float s = sight(xz);
  float grey = dot(col, vec3(0.3, 0.59, 0.11));
  return mix(mix(vec3(grey), col, 0.45) * uVisionAt.w, col, s);
}
`;function De(){return{uShadowMap:{value:null},uShadowMatrix:{value:new a},uShadow:{value:new x(0,1/2048,.6,0)},uClouds:{value:new x(0,.45,1.6,.7)}}}var Q={cell:16,base:120,thick:7},Oe=`
const float CLOUD_CELL = ${Q.cell.toFixed(1)};
const float CLOUD_BASE = ${Q.base.toFixed(1)};
const float CLOUD_THICK = ${Q.thick.toFixed(1)};
float cloudHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float cloudNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cloudHash(i), cloudHash(i + vec2(1.0, 0.0)), f.x), mix(cloudHash(i + vec2(0.0, 1.0)), cloudHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// 1 where the square (its index on the deck) is cloud: a slow noise for the patches, each square's own for their edges.
// However overcast, open sky between them: the most cover (1) about two thirds of the squares, a fair day's (0.4)
// about a third
float cloudBlock(vec2 cell, float cover) {
  float n = cloudNoise(cell * 0.12) * 0.75 + cloudHash(cell + 0.37) * 0.25;
  return step(0.64 - 0.24 * cover, n);
}
`,ke=`${Oe}
uniform sampler2D uShadowMap;
uniform mat4 uShadowMatrix;
uniform vec4 uShadow;
uniform vec4 uClouds;
// under the deck straight up (the sun's slant left out: one never sees a cloud and its shadow together), its squares
// soft at their edges a few metres across
float cloudShade(vec2 xz) {
  if (uClouds.y <= 0.0) return 1.0;
  vec2 p = (xz - uClouds.zw * uClouds.x) / CLOUD_CELL - 0.5;
  vec2 i = floor(p), f = smoothstep(0.3, 0.7, fract(p));
  float cover = mix(mix(cloudBlock(i, uClouds.y), cloudBlock(i + vec2(1.0, 0.0), uClouds.y), f.x),
                    mix(cloudBlock(i + vec2(0.0, 1.0), uClouds.y), cloudBlock(i + vec2(1.0, 1.0), uClouds.y), f.x), f.y);
  return 1.0 - cover * uShadow.w;
}
float sunLight(vec3 world, vec3 n) {
  float c = cloudShade(world.xz);
  if (uShadow.x < 0.5) return c;
  vec4 s = uShadowMatrix * vec4(world + n * 0.06, 1.0);
  vec3 p = s.xyz / s.w;
  if (p.x <= 0.0 || p.x >= 1.0 || p.y <= 0.0 || p.y >= 1.0 || p.z >= 1.0) return c;
  // two taps across the point, each the four texels about it weighed by where it falls between them (eight reads:
  // one fewer than the nine it was): the shade's edge a smooth line, not the map's texels in steps
  float lit = 0.0;
  for (int i = 0; i < 2; i++) {
      vec2 t = (p.xy + (float(i) - 0.5) * vec2(1.3, 1.3) * uShadow.y) / uShadow.y - 0.5;
      vec2 f = fract(t);
      vec2 o = (floor(t) + 0.5) * uShadow.y;
      float z = p.z - 0.0015;
      float a = step(z, texture2D(uShadowMap, o).r);
      float b = step(z, texture2D(uShadowMap, o + vec2(uShadow.y, 0.0)).r);
      float c2 = step(z, texture2D(uShadowMap, o + vec2(0.0, uShadow.y)).r);
      float d = step(z, texture2D(uShadowMap, o + vec2(uShadow.y)).r);
      lit += mix(mix(a, b, f.x), mix(c2, d, f.x), f.y);
    }
  lit *= 0.5;
  // toward the map's edge the shade fades out, not a line where it stops
  vec2 e = min(p.xy, 1.0 - p.xy);
  lit = mix(1.0, lit, smoothstep(0.0, 0.06, min(e.x, e.y)));
  return lit * c;
}
float sunShade(vec3 world) {
  return mix(uShadow.z, 1.0, sunLight(world, vec3(0.0, 1.0, 0.0)));
}
`;function Ae(e,n,r=new t){let i=Math.cos(n);return r.set(Math.sin(e)*i,Math.sin(n),-Math.cos(e)*i)}var $=Math.PI/180;function je(e,n,r=new t,i=1){let a,o,s=e=>{let t=.14+.86*Math.min(1,Math.max(0,e));return[105+150*t,Math.max(4,Math.min(82,64*i*Math.sin(Math.PI*t)))]};if(n!==null){let[e,t]=s(0);a=(100+(e-100)*n)*$,o=(2+(t-2)*n)*$}else{let[t,n]=s(e);a=t*$,o=n*$}return{dir:Ae(a,o,r),elevation:o}}var Me=Ae(200*$,52*$),Ne=class{size;target;camera=new p(-1,1,1,-1,1,400);depth=new _({vertexShader:`
      void main() {
        vec4 p = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * p;
      }`,fragmentShader:`void main() { gl_FragColor = vec4(1.0); }`});bias=new a().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);casters=[];kept=[];constructor(e){this.size=e,this.target=new n(e,e,{depthBuffer:!0}),this.target.depthTexture=new o(e,e,ne),this.target.depthTexture.minFilter=this.target.depthTexture.magFilter=f,this.camera.layers.set(1)}render(e,n,r,i,a,o,s,c){let l=this.camera;l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=1,l.far=400,l.updateProjectionMatrix();let u=new t(r,0,i);l.position.copy(u).addScaledVector(o,150),l.up.set(0,1,0),Math.abs(o.y)>.999&&l.up.set(0,0,-1),l.lookAt(u),l.updateMatrixWorld();let d=2*a/this.size,f=l.matrixWorldInverse,p=new t(0,0,0).applyMatrix4(f),m=p.x-Math.round(p.x/d)*d,h=p.y-Math.round(p.y/d)*d,g=new t().setFromMatrixColumn(l.matrixWorld,0),_=new t().setFromMatrixColumn(l.matrixWorld,1);l.position.addScaledVector(g,m).addScaledVector(_,h),l.updateMatrixWorld(),this.casters.length=this.kept.length=0,n.traverseVisible(e=>{let t=e;t.isMesh&&(c?.(t)&&t.layers.enable(1),t.layers.isEnabled(1)&&(this.casters.push(t),this.kept.push(t.material),t.material=t.userData.depth??this.depth))});let v=e.getRenderTarget(),y=n.background;n.background=null,e.setRenderTarget(this.target),e.clear(!0,!0,!1),e.render(n,l),e.setRenderTarget(v),n.background=y,this.casters.forEach((e,t)=>e.material=this.kept[t]),s.uShadowMap.value=this.target.depthTexture,s.uShadowMatrix.value.copy(this.bias).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),s.uShadow.value.x=1,s.uShadow.value.y=1/this.size}dispose(){this.target.dispose(),this.depth.dispose()}},Pe=9;function Fe(){let e={uZenith:{value:new s(.32,.5,.78)},uHorizon:{value:new s(.7,.76,.82)},uSunDir:{value:new t(0,1,0)},uSunColor:{value:new s(1,.95,.85)},uDisc:{value:.9995},uClouds:{value:new x(0,.45,1.6,.7)},uCloudColor:{value:new s(1,1,1)},uGlow:{value:0},uGrey:{value:0},uFlash:{value:0}},n=new _({uniforms:e,side:1,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
        gl_Position = p.xyww; // on the far plane
      }`,fragmentShader:`${Oe}
      uniform vec3 uZenith, uHorizon, uSunDir, uSunColor, uCloudColor;
      uniform float uDisc, uGlow, uGrey, uFlash;
      uniform vec4 uClouds;
      const vec3 GLOW_SUN = vec3(1.0, 0.42, 0.16);   // the band toward the sun
      const vec3 GLOW_AWAY = vec3(0.62, 0.36, 0.58); // ... and away from it, the evening's pink-violet
      const vec3 GREY = vec3(0.5, 0.52, 0.55);
      const float BANDS = ${Pe.toFixed(1)};
      varying vec3 vDir;
      // a 0..1 in BANDS flat steps
      float band(float x) { return floor(clamp(x, 0.0, 1.0) * BANDS + 0.5) / BANDS; }
      void main() {
        vec3 d = normalize(vDir);
        float up = max(d.y, 0.0);
        vec3 col = mix(uHorizon, uZenith, band(pow(up, 0.55)));
        if (d.y < 0.0) col = uHorizon; // below the horizon: the haze the far ground goes into
        float s = dot(d, uSunDir);
        // how far round toward the sun this way is, along the horizon (1 under it, 0 opposite)
        vec2 ha = d.xz, hs = uSunDir.xz;
        float toward = length(ha) > 1e-4 && length(hs) > 1e-4 ? 0.5 + 0.5 * dot(normalize(ha), normalize(hs)) : 0.5;
        vec3 glow = mix(GLOW_AWAY, GLOW_SUN, toward * toward);
        // the evening's band: low in the sky, deepest under the sun, a little up the sky over it
        float eve = (1.0 - smoothstep(-0.02, 0.18 + 0.22 * toward * toward, d.y)) * (0.45 + 0.55 * toward * toward);
        col = mix(col, glow, uGlow * band(eve) * 0.85);
        col = mix(col, GREY * (0.8 + 0.2 * band(up)), uGrey);
        float hide = 1.0 - uGrey * 0.92;
        // the sun a square, face on (its sides along the sky's level and up), in two steps of glow round it and a
        // wide one round them
        vec3 t1 = normalize(cross(uSunDir, abs(uSunDir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
        vec3 t2 = cross(t1, uSunDir);
        float sq = s > 0.0 ? max(abs(dot(d, t1)), abs(dot(d, t2))) : 9.0;
        float r = sqrt(2.0 * (1.0 - uDisc)) * 1.1;
        col += uSunColor * (step(sq, r * 2.2) * 0.22 + step(sq, r * 3.6) * 0.12 + band(pow(max(s, 0.0), 24.0)) * (0.25 + 0.35 * uGlow)) * hide;
        col = mix(col, uSunColor * 1.6, step(sq, r) * hide);
        // the stars, where the sky has gone dark
        float dark = 1.0 - smoothstep(0.03, 0.16, dot(uZenith, vec3(0.3, 0.55, 0.15)));
        float cloudy = 0.0;
        // the deck of clouds overhead, met where the way up crosses its underside: a square of cloud there is its
        // underside; if not, any met on the way up through its thickness is the side of one (the side facing x or
        // facing z, each its own shade)
        if (d.y > 0.015 && uClouds.y > 0.0) {
          vec2 drift = uClouds.zw * uClouds.x;
          float below = max(CLOUD_BASE - cameraPosition.y, 1.0);
          vec2 p1 = cameraPosition.xz + d.xz * (below / d.y) - drift;
          vec2 p2 = cameraPosition.xz + d.xz * ((below + CLOUD_THICK) / d.y) - drift;
          vec2 at = floor(p1 / CLOUD_CELL);
          float face = cloudBlock(at, uClouds.y);
          for (int k = 1; k <= 8; k++) {
            if (face > 0.0) break;
            vec2 next = floor(mix(p1, p2, float(k) / 8.0) / CLOUD_CELL);
            if (next != at) {
              if (cloudBlock(next, uClouds.y) > 0.5) face = next.x != at.x ? 2.0 : 3.0;
              at = next;
            }
          }
          if (face > 0.0) {
            float shade = face < 1.5 ? 0.84 : face < 2.5 ? 0.97 : 0.9;
            vec3 cloud = uCloudColor * shade + uSunColor * step(1.5, face) * 0.06 * (1.0 - uGrey);
            // of the sky they are in: some of its colour there (the undersides more); under a grey sky its colour a
            // shade lighter, the sides a little lighter again
            cloud = mix(cloud, col * (1.08 + 0.6 * (shade - 0.84)), face < 1.5 ? 0.4 : 0.2);
            cloud = mix(cloud, col * (1.1 + 0.7 * (shade - 0.84)), uGrey);
            // and by night dim, the sky's dark between them
            cloud *= 1.0 - 0.45 * dark;
            vec3 lit = mix(glow * 1.15, vec3(1.0, 0.78, 0.45), pow(max(s, 0.0), 6.0)) * (0.55 + 0.45 * shade);
            cloud = mix(cloud, lit, uGlow * (0.55 + 0.45 * toward));
            cloud = mix(cloud, vec3(0.92, 0.94, 1.05) * 1.6, uFlash * 0.7);
            // (into the haze toward the horizon)
            float far = smoothstep(0.03, 0.3, d.y);
            cloud = mix(uHorizon, cloud, far);
            cloudy = smoothstep(0.015, 0.08, d.y);
            col = mix(col, cloud, cloudy);
          }
        }
        if (dark > 0.0 && d.y > 0.0) {
          vec3 sp = d * 240.0;
          vec3 cell = floor(sp);
          float r = cloudHash(cell.xy + cell.z * 17.31);
          vec3 f = abs(fract(sp) - 0.5);
          float star = step(0.993, r) * step(max(f.x, max(f.y, f.z)), 0.2) * (0.55 + 0.9 * cloudHash(cell.zy + 3.1));
          float tw = 0.75 + 0.25 * step(0.0, sin(uClouds.x * (2.0 + 3.0 * r) + r * 40.0));
          col += vec3(0.9, 0.93, 1.0) * star * tw * dark * (1.0 - cloudy) * step(0.06, d.y) * (1.0 - uGrey);
        }
        col += vec3(0.5, 0.52, 0.6) * uFlash * 0.35;
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new c(new y(100,32,16),n);return r.frustumCulled=!1,r.renderOrder=-1e3,{mesh:r,uniforms:e}}var Ie={world:[.25,.6],hands:[.7,1.6]};function Le(){return{...De(),uLightMap:{value:null},uLightRect:{value:new x(0,0,1,1)},uFogColor:{value:new s(.016,.022,.045)},uFog:{value:new l(26,52)},uSky:{value:new s(.11,.14,.26)},uGround:{value:new s(.04,.045,.07)},uMoonDir:{value:new t(-.35,.8,.45).normalize()},uMoonColor:{value:new s(.1,.12,.2)},uSpriteAmbient:{value:new s(.2,.24,.38)},uMinLight:{value:.3},uVision:{value:null},uVisionAt:{value:new x(0,0,0,1)},uReal:{value:0},uDeep:{value:1},uTorchPos:{value:new x(0,0,0,0)},uTorchDir:{value:new x(0,0,1,.9)},uTorchColor:{value:new s(1,.93,.8)},uTorchNear:{value:new l(...Ie.world)}}}var Re=`
uniform sampler2D uLightMap;
uniform vec4 uLightRect;
uniform vec3 uFogColor;
uniform vec2 uFog;
vec3 sampleLightMap(vec2 xz) {
  return texture2D(uLightMap, (xz - uLightRect.xy) * uLightRect.zw).rgb * ${2 .toFixed(1)};
}
float fogFactor(float viewDepth) {
  return clamp((viewDepth - uFog.x) / (uFog.y - uFog.x), 0.0, 1.0);
}
uniform float uReal, uDeep;
uniform vec4 uTorchPos, uTorchDir;
uniform vec2 uTorchNear;
uniform vec3 uTorchColor;
// the torch's light on a point (n: the face's normal in the world; none: a body lit from wherever it is seen), its
// beam's edge soft, falling off with the square of the distance, gone by TORCH_RANGE
vec3 torchLight(vec3 world, vec3 n) {
  if (uTorchPos.w <= 0.0) return vec3(0.0);
  vec3 d = world - uTorchPos.xyz;
  float r = length(d);
  vec3 l = d / max(r, 1e-3);
  float a = dot(l, uTorchDir.xyz);
  float beam = smoothstep(uTorchDir.w, mix(uTorchDir.w, 1.0, 0.6), a);
  // (a faint spill round it: the beam's own glare off the street)
  beam = beam + 0.08 * smoothstep(uTorchDir.w - 0.25, uTorchDir.w, a);
  // (nothing right against it: uTorchNear, the hands and the gun it is on not lit by it, one in one's face lit)
  float fall = 1.0 / (1.0 + 0.01 * r * r) * smoothstep(${30 .toFixed(1)}, ${16.5.toFixed(1)}, r) * smoothstep(uTorchNear.x, uTorchNear.y, r);
  float face = dot(n, n) > 0.5 ? max(dot(n, -l), 0.0) * 0.85 + 0.15 : 1.0;
  return uTorchColor * (uTorchPos.w * beam * fall * face);
}
${Ee}
${ke}
`;function ze(t,n=!1){let r=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),a=new Set(Object.keys(t[0].morphAttributes)),o={},s={},c=t[0].morphTargetsRelative,l=new e,u=0;for(let e=0;e<t.length;++e){let d=t[e],f=0;if(r!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+e+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let t in d.attributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+e+`. All geometries must have compatible attributes; make sure "`+t+`" attribute exists among all geometries, or in none of them.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.attributes[t]),f++}if(f!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+e+`. Make sure all geometries have the same number of attributes.`),null;if(c!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+e+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!a.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+e+`.  .morphAttributes must be consistent throughout all geometries.`),null;s[t]===void 0&&(s[t]=[]),s[t].push(d.morphAttributes[t])}if(n){let t;if(r)t=d.index.count;else if(d.attributes.position!==void 0)t=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+e+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,t,e),u+=t}}if(r){let e=0,n=[];for(let r=0;r<t.length;++r){let i=t[r].index;for(let t=0;t<i.count;++t)n.push(i.getX(t)+e);e+=t[r].attributes.position.count}l.setIndex(n)}for(let e in o){let t=Be(o[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in s){let t=s[e][0].length;if(t!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<s[e].length;++r)t.push(s[e][r][n]);let r=Be(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}}return l}function Be(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new m(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Ve(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}export{A as C,O as S,pe as _,Le as a,ce as b,Fe as c,be as d,se as f,_e as g,ve as h,Ie as i,je as l,X as m,Ve as n,Me as o,oe as p,Re as r,Ne as s,ze as t,Ce as u,ye as v,w,k as x,le as y};