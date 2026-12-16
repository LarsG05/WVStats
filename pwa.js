(() => {
const install=document.getElementById('pwa-install'), status=document.getElementById('pwa-status'), help=document.getElementById('pwa-help'), instructions=document.getElementById('pwa-instructions');
let promptEvent;
help.onclick=()=>{instructions.hidden=!instructions.hidden;};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;install.hidden=false;});
install.onclick=async()=>{if(!promptEvent)return;const event=promptEvent;promptEvent=null;install.hidden=true;try{await event.prompt();await event.userChoice;}catch{instructions.hidden=false;}};
window.addEventListener('appinstalled',()=>{install.hidden=true;});
if('serviceWorker' in navigator && window.isSecureContext && location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{status.textContent='Offline beschikbaar';}).catch(()=>{status.textContent='Offline opslag niet beschikbaar';});
}else status.textContent='Open via HTTPS om de app te installeren.';
})();