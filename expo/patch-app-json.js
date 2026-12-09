const fs=require('fs'),a=JSON.parse(fs.readFileSync('app.json','utf8')),e=a.expo;
e.name='Dompet Kita';e.slug='dompet-kita';e.version='1.0.0';e.orientation='portrait';e.userInterfaceStyle='automatic';e.icon='./assets/icon.png';
e.android=Object.assign({},e.android,{package:'id.dompetkita.app',versionCode:1,adaptiveIcon:{foregroundImage:'./assets/adaptive-icon.png',backgroundColor:'#2f6bdb'}});
e.version=process.env.VNAME||'1.2.0';e.android.versionCode=+(process.env.VCODE||3);
e.plugins=(e.plugins||[]).filter(x=>(Array.isArray(x)?x[0]:x)!=='expo-splash-screen');e.plugins.push(['expo-splash-screen',{backgroundColor:'#eef3fa',image:'./assets/splash-icon.png',imageWidth:150,dark:{backgroundColor:'#0d1526',image:'./assets/splash-icon.png'}}]);
delete e.owner;fs.writeFileSync('app.json',JSON.stringify(a,null,2));console.log('app.json ok');
