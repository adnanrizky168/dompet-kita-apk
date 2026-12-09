// Membuat ikon aplikasi (PNG) tanpa pustaka tambahan.
const zlib=require('zlib'),fs=require('fs');
const T=new Uint32Array(256).map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;return c>>>0});
const crc=b=>{let c=0xFFFFFFFF;for(const x of b)c=T[(c^x)&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]),c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c])};
function png(n,fn){const raw=Buffer.alloc(n*(n*4+1));for(let y=0;y<n;y++){raw[y*(n*4+1)]=0;for(let x=0;x<n;x++){const p=fn(x/n,y/n),o=y*(n*4+1)+1+x*4;raw[o]=p[0];raw[o+1]=p[1];raw[o+2]=p[2];raw[o+3]=p[3]}}
 const h=Buffer.alloc(13);h.writeUInt32BE(n,0);h.writeUInt32BE(n,4);h[8]=8;h[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',h),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))])}
const ring=(u,v)=>{const r=Math.hypot(u-.5,v-.5);return r<.28&&r>.11};
fs.mkdirSync('assets',{recursive:true});
fs.writeFileSync('assets/icon.png',png(1024,(u,v)=>ring(u,v)?[255,255,255,255]:[47,107,219,255]));
fs.writeFileSync('assets/adaptive-icon.png',png(1024,(u,v)=>ring(u,v)?[255,255,255,255]:[0,0,0,0]));
fs.writeFileSync('assets/splash-icon.png',png(512,(u,v)=>ring(u,v)?[47,107,219,255]:[0,0,0,0]));
console.log('ikon dibuat');
