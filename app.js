const el = id => document.getElementById(id);
let lights = [], events = [];
function log(message) {
  events.unshift(new Date().toLocaleTimeString() + ' · ' + message);
  events = events.slice(0, 50);
}
function reset() {
  lights = Array.from({length:10}, (_,i) => ({id:i+1, fault:false, online:true}));
  events = []; el('ambient').value = 20; log('Simulation started'); render();
}
function name(id) { return 'SL-' + String(id).padStart(2,'0'); }
function render() {
  const dark = Number(el('ambient').value) < 40;
  el('lux').textContent = el('ambient').value + '% · ' + (dark ? 'Dark' : 'Daylight');
  const online = lights.filter(l => l.online).length;
  const faults = lights.filter(l => l.online && l.fault).length;
  const on = lights.filter(l => l.online && !l.fault && dark).length;
  el('stats').innerHTML = [[10,'Total lights'],[on,'Lights ON'],[faults,'Reported faults'],[10-online,'Offline']].map(([n,t]) => '<div class="stat"><strong>'+n+'</strong>'+t+'</div>').join('');
  el('lights').innerHTML = lights.map(l => {
    const state = !l.online ? 'Offline' : l.fault ? 'Lamp fault' : dark ? 'ON' : 'OFF';
    const cls = !l.online || l.fault ? 'bad' : 'badge';
    const dot = !l.online || l.fault ? 'fault' : dark ? 'on' : '';
    return '<article class="card"><span class="lamp '+dot+'"></span><span class="'+cls+'">'+state+'</span><h3>'+name(l.id)+'</h3><small>Location '+l.id+' · Wi-Fi '+(l.online?'connected':'disconnected')+'</small></article>';
  }).join('');
  el('alerts').replaceChildren(...events.map(e => {const li=document.createElement('li'); li.textContent=e; return li;}));
}
for(let i=1;i<=10;i++) {const opt=document.createElement('option'); opt.value=i; opt.textContent=name(i); el('selected').append(opt);}
el('ambient').addEventListener('input',render);
el('lampFault').onclick = () => {
  const l=lights[Number(el('selected').value)-1]; l.fault=!l.fault;
  if(l.online) log(name(l.id)+(l.fault?' lamp fault detected':' lamp fault cleared'));
  else log(name(l.id)+' local lamp state changed while offline');
  render();
};
el('wifiFault').onclick = () => {
  const l=lights[Number(el('selected').value)-1]; l.online=!l.online;
  log(name(l.id)+(l.online?' Wi-Fi restored'+(l.fault?' · lamp fault reported':''):' Wi-Fi disconnected'));
  render();
};
el('reset').onclick=reset;
reset();
