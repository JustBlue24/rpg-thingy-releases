'use strict';
(async()=>{
 try{
  const r=await fetch('https://api.github.com/repos/JustBlue24/rpg-thingy-releases/releases/latest',{credentials:'omit',signal:AbortSignal.timeout(8000)});
  if(!r.ok)return;
  const release=await r.json();
  if(!/^launcher-v\d+\.\d+\.\d+$/.test(release.tag_name))return;
  const url='https://github.com/JustBlue24/rpg-thingy-releases/releases/download/'+release.tag_name+'/Team-Cheese-Setup.exe';
  if(!release.assets?.some(a=>a.name==='Team-Cheese-Setup.exe'&&a.browser_download_url===url))return;
  document.getElementById('download').href=url;
  document.getElementById('platform').textContent='Windows 64-bit · '+release.tag_name.slice(9);
 }catch{}
})();
