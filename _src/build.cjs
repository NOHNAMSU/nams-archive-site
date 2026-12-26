const fs = require('node:fs');
const path = require('node:path');
const {build, buildSync, transformSync} = require('esbuild');
const {renderToString} = require('react-dom/server');
const {createElement} = require('react');
const Module = require('node:module');

const root = path.resolve(__dirname, '..');
const assets = path.join(root, 'assets/edition');
const options = {
  absWorkingDir: __dirname, bundle: true, write: false, jsx: 'automatic', target: 'es2020',
  nodePaths: [path.dirname(path.dirname(require.resolve('react/package.json')))],
  define: {'process.env.NODE_ENV':'"production"'}
};

// Use the same component imports for the static HTML and the browser.
const pages = {
  main: "import {Main as Page} from './Main';",
  work: "import {WorkPage as Page} from './Work';",
  about: "import {AboutPage as Page} from './About';",
  contact: "import {Contact as Page} from './Contact';",
  404: "const Page = undefined;"
};
const styles = {
  main: ['main'], work: ['project-showcase','for-me'], contact: ['contact']
};
function render(page) {
  const server = buildSync({...options, platform:'node', format:'cjs', external:['react','react/*'],
    stdin:{resolveDir:__dirname, loader:'jsx', contents:pages[page] +
      "import {App} from './App'; export default <App page="+JSON.stringify(page)+" Page={Page}/>;"}});
  const mod = new Module(__filename,module);
  mod.paths = module.paths;
  mod._compile(server.outputFiles[0].text,__filename);
  return renderToString(mod.exports.default);
}

const paths=Object.entries(require('./type.json')).map(([name,d])=>
  createElement('path',{id:'main-'+name,key:name,d}));
const typeDefs=renderToString(createElement('svg',{'aria-hidden':true,width:0,height:0,style:{position:'absolute'}},
  createElement('defs',null,paths)));
// Opt in before external stylesheets load, even on a cold navigation.
const navigation = '<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>';
const preferences = ['theme','locale'].map(name => transformSync(
  fs.readFileSync(path.join(__dirname,name+'.js'),'utf8'),{minify:true,target:'es2020'}
).code).join('\n');

async function buildSite() {
  // Virtual entry points avoid shipping the project viewer on every page.
  const bundle = await build({...options, platform:'browser', format:'esm', splitting:true, minify:true, charset:'utf8',
    entryPoints: {common:'site.css', ...Object.fromEntries(Object.keys(pages).map(name=>[name,'page:'+name]))},
    outdir:assets, entryNames:'site-[name]-[hash]', chunkNames:'site-shared-[hash]',
    external:['/assets/*'], metafile:true, legalComments:'eof',
    plugins:[{name:'page-entries',setup(builder){
      builder.onResolve({filter:/^page:/}, args=>({path:args.path.slice(5),namespace:'page'}));
      builder.onLoad({filter:/.*/,namespace:'page'}, ({path:name})=>{
        const imports=(styles[name]||[]).map(file=>"import './"+file+".css';").join('\n');
        return {resolveDir:__dirname,loader:'js',contents:imports+"import {hydrate} from './client';"+pages[name]+"hydrate(Page);"};
      });
    }}]
  });
  const files = new Map(bundle.outputFiles.map(f=>[path.basename(f.path),f.contents]));
  const entries = Object.entries(bundle.metafile.outputs);
  const url = file=>'/assets/edition/'+path.basename(file);
  const cssLink = file=>'<link rel="stylesheet" href="'+url(file)+'">';
  const common = entries.find(([,out])=>out.entryPoint==='site.css')[0];
  const documents = new Map();
  for(const page of Object.keys(pages)){
    const [script,meta]=entries.find(([,out])=>out.entryPoint==='page:'+page);
    const style=(meta.cssBundle ? cssLink(meta.cssBundle) : '') + cssLink(common);
    const preload=meta.imports.map(i=>'<link rel="modulepreload" href="'+url(i.path)+'">').join('');
    const title=page==='main'?'NAMS ARCHIVE':page[0].toUpperCase()+page.slice(1)+' | NAMS ARCHIVE';
    const firstVisit=page==='main'?"<script>try{if(sessionStorage.getItem('nams-type-intro'))document.documentElement.dataset.mainEntered='true'}catch{}</script>":'';
    const workPending=page==='work'?"<script>if(new URLSearchParams(location.search).get('category'))document.documentElement.dataset.workPending='';</script>":'';
    const scriptFallback=page==='work'?' onerror="delete document.documentElement.dataset.workPending"':'';
    const content=(page==='main'?typeDefs:'')+'<div id="archive" data-page="'+page+'">'+render(page)+'</div>';
    const boot='<script type="module" src="'+url(script)+'"'+scriptFallback+'></script>';
    const html='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><meta name="description" content="NAMS ARCHIVE — 노남수의 디자인과 개발 포트폴리오"><link rel="icon" href="/assets/edition/mark.svg"><script>'+preferences+'</script>'+firstVisit+workPending+navigation+style+preload+boot+'</head><body>'+content+'</body></html>';
    const routes=page==='main'?['index.html']:page==='404'?['404.html']:[page+'/index.html',page+'.html'];
    for(const file of routes)documents.set(file,html);
  }
  for(const [name,bytes] of files)fs.writeFileSync(path.join(assets,name),bytes);
  for(const [name,html] of documents)fs.writeFileSync(path.join(root,name),html);
  // Only remove obsolete generated files after all routes render successfully.
  const generated=/^site-(?:[a-f0-9]{12}|(?:main|work|about|contact|404|common|shared)-[A-Z0-9]{8})\.(?:js|css)$/;
  for(const name of fs.readdirSync(assets)){
    if(generated.test(name) && !files.has(name))fs.unlinkSync(path.join(assets,name));
  }
  console.log('Rendered',documents.size,'routes with',files.size,'assets.');
}
buildSite().catch(error=>{console.error(error);process.exitCode=1;});
