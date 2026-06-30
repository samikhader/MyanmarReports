(function(){'use strict';
const UC={stable:{emoji:'🟢',label:'STABLE',cls:'stable'},elevated:{emoji:'🟡',label:'ELEVATED',cls:'elevated'},high:{emoji:'🟠',label:'HIGH',cls:'high'},critical:{emoji:'🔴',label:'CRITICAL',cls:'critical'}};
const KS=[{value:'5.2M',label:'Internally Displaced',sub:'UNHCR/IOM 2026'},{value:'96K+',label:'Conflict Deaths',sub:'ACLED since 2021'},{value:'<50%',label:'Junta-Held Territory',sub:'IISS Mar 2026'},{value:'138+',label:'Townships Blacked Out',sub:'Telecom/Athan'}];
let rc=null,tc=null;
document.addEventListener('DOMContentLoaded',function(){
  var row=document.getElementById('stats-row');
  KS.forEach(function(s){var d=document.createElement('div');d.className='stat-card';d.innerHTML='<div class="stat-value">'+s.value+'</div><div class="stat-label">'+s.label+'</div><div class="stat-sub">'+s.sub+'</div>';row.appendChild(d);});
  var nav=document.getElementById('date-nav');
  REPORTS.forEach(function(r,i){var b=document.createElement('button');b.className='date-tab'+(i===0?' active':'');b.textContent=r.label;b.addEventListener('click',function(){document.querySelectorAll('.date-tab').forEach(function(x){x.classList.remove('active');});b.classList.add('active');render(i);});nav.appendChild(b);});
  render(0);buildTrend();
});
function render(idx){
  var r=REPORTS[idx],cfg=UC[r.unrestLevel];
  var bn=document.getElementById('unrest-banner');bn.className='unrest-banner '+cfg.cls;
  bn.innerHTML='<div><div class="unrest-badge"><span>'+cfg.emoji+'</span> OVERALL UNREST: '+cfg.label+'</div></div><div class="unrest-meta">Report date: <strong>'+r.label+'</strong></div>';
  document.getElementById('header-date').textContent='Updated '+r.label;
  document.getElementById('summary-text').textContent=r.summary;
  document.getElementById('alert-headline').textContent='⚡ '+r.escalationFlag.headline;
  document.getElementById('alert-detail').textContent=r.escalationFlag.detail;
  var list=document.getElementById('indicator-list');list.innerHTML='';
  r.indicators.forEach(function(ind,i){var el=document.createElement('div');el.className='indicator-item';el.innerHTML='<div class="indicator-top"><div><div class="indicator-label">'+ind.label+'</div><div class="indicator-desc">'+ind.description+'</div></div><span class="score-badge score-'+ind.score+'">'+ind.score+' / 5</span></div><div class="bar-track"><div class="bar-fill fill-'+ind.score+'"></div></div><div class="indicator-note">'+ind.note+'</div>'+(i<r.indicators.length-1?'<hr class="indicator-divider">':'');list.appendChild(el);});
  var ctx=document.getElementById('radar-chart').getContext('2d');if(rc)rc.destroy();
  rc=new Chart(ctx,{type:'radar',data:{labels:r.indicators.map(function(i){return i.label;}),datasets:[{label:'Score',data:r.indicators.map(function(i){return i.score;}),borderColor:'rgba(218,54,51,0.9)',backgroundColor:'rgba(218,54,51,0.15)',pointBackgroundColor:'rgba(218,54,51,0.9)',pointBorderColor:'#161b22',pointRadius:4,borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,scales:{r:{min:0,max:5,ticks:{stepSize:1,color:'#484f58',backdropColor:'transparent',font:{size:10}},grid:{color:'#30363d'},angleLines:{color:'#30363d'},pointLabels:{color:'#8b949e',font:{size:11}}}},plugins:{legend:{display:false},tooltip:{backgroundColor:'#1c2128',borderColor:'#30363d',borderWidth:1,titleColor:'#e6edf3',bodyColor:'#8b949e'}}}});
  var sg=document.getElementById('sources-grid');sg.innerHTML='';
  r.sources.forEach(function(s){var a=document.createElement('a');a.className='source-tag';a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.label;sg.appendChild(a);});
}
function buildTrend(){
  if(REPORTS.length<2){document.getElementById('trend-wrap').innerHTML='<p style="color:var(--text-muted);font-size:.8rem;text-align:center;padding-top:3rem;">Trend chart available after 2+ daily reports.</p>';return;}
  var rev=REPORTS.slice().reverse(),labs=rev.map(function(r){return r.label;}),keys=rev[0].indicators.map(function(i){return i.key;}),cols=['#388bfd','#da3633','#d29922','#2ea043','#a371f7','#79c0ff','#e07b25'];
  var ds=keys.map(function(key,ki){var ind=REPORTS[0].indicators.find(function(i){return i.key===key;});return{label:ind?ind.label:key,data:rev.map(function(r){var f=r.indicators.find(function(i){return i.key===key;});return f?f.score:null;}),borderColor:cols[ki%cols.length],backgroundColor:'transparent',tension:0.3,pointRadius:3,borderWidth:1.5};});
  var ctx=document.getElementById('trend-chart').getContext('2d');if(tc)tc.destroy();
  tc=new Chart(ctx,{type:'line',data:{labels:labs,datasets:ds},options:{responsive:true,maintainAspectRatio:false,scales:{x:{ticks:{color:'#8b949e',font:{size:10}},grid:{color:'#30363d'}},y:{min:0,max:5,ticks:{color:'#8b949e',font:{size:10},stepSize:1},grid:{color:'#30363d'}}},plugins:{legend:{display:true,labels:{color:'#8b949e',font:{size:10},boxWidth:12}},tooltip:{backgroundColor:'#1c2128',borderColor:'#30363d',borderWidth:1,titleColor:'#e6edf3',bodyColor:'#8b949e'}}}});
}
})();
