// Menyalin font ke folder web/fonts supaya tidak perlu internet saat dibuka.
const fs=require('fs'),path=require('path');
const out=process.argv[2];fs.mkdirSync(out,{recursive:true});let css='';
const fams=[['@fontsource/plus-jakarta-sans','Plus Jakarta Sans','plus-jakarta-sans',[400,500,600,700]],['@fontsource/fraunces','Fraunces','fraunces',[600,700]]];
for(const [pkg,name,file,ws] of fams){
  for(const w of ws){
    const f=`${file}-latin-${w}-normal.woff2`,src=path.join('node_modules',pkg,'files',f);
    if(!fs.existsSync(src)){console.log('lewati',f);continue}
    fs.copyFileSync(src,path.join(out,f));
    css+=`@font-face{font-family:"${name}";font-style:normal;font-weight:${w};font-display:swap;src:url(${f}) format("woff2")}\n`;
  }
}
fs.writeFileSync(path.join(out,'fonts.css'),css);console.log('font siap');
