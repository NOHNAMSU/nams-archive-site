const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {buildSync}=require('esbuild');
const {renderToString}=require('react-dom/server');
const {createElement}=require('react');
const Module=require('node:module');

const root=path.resolve(__dirname,'..'), assets=path.join(root,'assets/edition');
const options={absWorkingDir:__dirname,bundle:true,write:false,jsx:'automatic',target:'es2020',
  nodePaths:[path.dirname(path.dirname(require.resolve('react/package.json')))],define:{'process.env.NODE_ENV':'"production"'}};
const server=buildSync({...options,entryPoints:['App.jsx'],platform:'node',format:'cjs',external:['react','react/*']});
const mod=new Module(__filename,module);
mod.filename=__filename;mod.paths=module.paths;
mod._compile(server.outputFiles[0].text,__filename);
const {App}=mod.exports;
const css=buildSync({...options,entryPoints:['site.css'],minify:true,external:['/assets/*']});
function emit(name,file,prefix='site'){
  const hash=crypto.createHash('sha256').update(file.contents).digest('hex').slice(0,12);
  const filename=prefix+'-'+hash+'.'+name;
  fs.writeFileSync(path.join(assets,filename),file.contents);
  return filename;
}
const client=buildSync({...options,entryPoints:['client.jsx'],minify:true,platform:'browser'});
const script=emit('js',client.outputFiles[0]), style=emit('css',css.outputFiles[0]);
const preferences=['theme','locale'].map(name=>fs.readFileSync(path.join(__dirname,name+'.js'),'utf8')).join('\n');
// Set NAMS_OPEN=1 when publishing an early public release.
const release='2026-12-25T00:00:00+09:00';
const gate=process.env.NAMS_OPEN!=='1' && Date.now()<Date.parse(release)
  ? fs.readFileSync(path.join(__dirname,'entry.html'),'utf8') : '';
for(const page of ['main','work','about','contact','404']){
  const title=page==='main'?'NAMS ARCHIVE':page[0].toUpperCase()+page.slice(1)+' | NAMS ARCHIVE';
  const firstVisit=page==='main'?"<script>try{if(sessionStorage.getItem('nams-intro-dec04'))document.documentElement.dataset.namsMainNoteEntered='true';sessionStorage.setItem('nams-intro-dec04','1')}catch{}</script>":'';
  // The static page has the default results. Keep a deep link from flashing them before hydration.
  const workPending=page==='work'?"<script>if(new URLSearchParams(location.search).get('category'))document.documentElement.dataset.workPending='';</script>":'';
  const scriptFallback=page==='work'?' onerror="delete document.documentElement.dataset.workPending"':'';
  const content=gate
    ? gate.replace('{{client}}',script).replace('{{page}}',page).replace('{{release}}',release)
    : '<div id="archive" data-page="'+page+'">'+renderToString(createElement(App,{page}))+'</div>';
  const boot=gate?'':'<script defer src="/assets/edition/'+script+'"'+scriptFallback+'></script>';
  const html='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><meta name="description" content="NAMS ARCHIVE — 노남수의 디자인과 개발 포트폴리오"><link rel="icon" href="/assets/edition/mark.svg"><script>'+preferences+'</script>'+firstVisit+workPending+'<link rel="stylesheet" href="/assets/edition/'+style+'">'+boot+'</head><body>'+content+'</body></html>';
  const files=page==='main'?['index.html']:page==='404'?['404.html']:[page+'/index.html',page+'.html'];
  for(const file of files)fs.writeFileSync(path.join(root,file),html);
}
for(const file of fs.readdirSync(assets)){
  if(/^(?:site-[a-f0-9]{12}\.(?:js|css))$/.test(file)
    && file!==script && file!==style)fs.unlinkSync(path.join(assets,file));
}
console.log('Rendered four pages, legacy URLs and 404.',script,style);
