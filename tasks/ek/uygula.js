const fs=require('fs'),R=__dirname+'/../../',rd=f=>fs.readFileSync(R+f,'utf8'),wr=(f,s)=>fs.writeFileSync(R+f,s);
let h=rd('web/yeni.html');const m=h.match(/<meta name="robots" content="noindex">\r?\n?/);if(!m||!h.includes('tema.css'))throw Error('yeni.html beklenen halde degil');
wr('web/index.html',h.replace(m[0],''));
wr('web/yeni.html','<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="robots" content="noindex"><title>MyG Kablo Kesit</title><script>location.replace("./"+location.hash)</script><p><a href="./">Kablo Kesit</a></p></html>\n');
console.log('uygulandi');
