/* Shared shell: sidebar, topbar, icons. Prototype only — no backend. */
const I = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
  ship:'<path d="M3 17c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0"/><path d="M5 14 4 9h16l-1 5"/><path d="M7 9V5h10v4"/><path d="M11 5V3h2v2"/>',
  doc:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
  flask:'<path d="M10 3v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M8 3h8"/><path d="M7 15h10"/>',
  stamp:'<path d="M5 21h14"/><path d="M6 17h12v-3H6Z"/><path d="M12 14V9"/><path d="M9 6a3 3 0 1 1 6 0c0 2-1.5 3-3 3s-3-1-3-3Z"/>',
  chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2.5-2.5A8 8 0 1 1 21 12Z"/><path d="M8 11h8M8 14h5"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/><path d="M7 15h4"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0"/><path d="M9 10h.01M15 10h.01"/>',
  wa:'<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 4 2.5 6.5 6.5 6.5l1-2-2.2-1-1 .8c-1.2-.6-1.9-1.3-2.4-2.4l.8-1-1-2.2Z"/>',
  grid:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h2l4 4V6L6 10H4a1 1 0 0 0-1 1Z"/><path d="M14 8a4 4 0 0 1 0 8"/><path d="M17.5 5.5a8 8 0 0 1 0 13"/>',
  tag:'<path d="M12 3H4v8l9 9 8-8Z"/><circle cx="8" cy="7" r="1.5"/>',
  check:'<path d="m5 13 4 4L19 7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  alert:'<path d="M12 3 2 20h20Z"/><path d="M12 9v5M12 17.5h.01"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  download:'<path d="M12 3v11"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
  send:'<path d="m3 11 18-8-8 18-2-8Z"/>',
  filter:'<path d="M4 5h16l-6 7v6l-4 2v-8Z"/>',
  handshake:'<path d="m9 12 3 3 8-8"/><path d="M4 7l5 5"/><path d="M2 12l7 7 3-3"/>',
  shield:'<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z"/><path d="m9.5 12 2 2 3.5-3.5"/>',
  msgsq:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m8 18-3 3v-3"/><path d="M8 9h8M8 13h5"/>',
  logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="m10 8-4 4 4 4"/><path d="M6 12h9"/>',
  chevr:'<path d="m9 6 6 6-6 6"/>'
};
function ic(name,cls){return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(I[name]||I.info)+'</svg>';}

const NAV = [
  {group:'Overview', items:[
    {id:'dashboard', href:'dashboard.html', label:'Dashboard', icon:'home', tag:'P1'},
    {id:'pending', href:'pending-actions.html', label:'Pending Actions', icon:'clock', tag:'P1'},
    {id:'updates', href:'updates.html', label:'Market Updates', icon:'megaphone', tag:'P1'},
  ]},
  {group:'Orders & Shipments', items:[
    {id:'current-orders', href:'current-orders.html', label:'Current Orders', icon:'ship', tag:'P1'},
    {id:'recent-orders', href:'recent-orders.html', label:'Recent Orders', icon:'box', tag:'P1'},
    {id:'bl-approval', href:'bl-approval.html', label:'BL Approvals', icon:'stamp', tag:'P1'},
  ]},
  {group:'Products & Pre-Sales', items:[
    {id:'catalogue', href:'catalogue.html', label:'Product Catalogue', icon:'grid', tag:'TBC'},
    {id:'approved', href:'approved-products.html', label:'Approved Products', icon:'shield', tag:'TBC'},
    {id:'inquiry', href:'inquiry.html', label:'Inquiry / RFQ', icon:'tag', tag:'TBC'},
    {id:'sample', href:'sample-request.html', label:'Sample Requests', icon:'flask', tag:'P1'},
  ]},
  {group:'Documents & Quality', items:[
    {id:'documents', href:'documents.html', label:'Document Finder', icon:'search', tag:'P1'},
    {id:'qc', href:'qc-reports.html', label:'QA / QC Reports', icon:'doc', tag:'P1'},
  ]},
  {group:'Finance', items:[
    {id:'financials', href:'financials.html', label:'Invoices & Payments', icon:'card', tag:'P1'},
  ]},
  {group:'Communication', items:[
    {id:'collaboration', href:'collaboration.html', label:'Collaboration Hub', icon:'msgsq', tag:'R2'},
    {id:'feedback', href:'feedback.html', label:'Feedback / Complaints', icon:'smile', tag:'P1'},
    {id:'whatsapp', href:'whatsapp.html', label:'WhatsApp Assistant', icon:'wa', tag:'P1'},
  ]},
  {group:'Account', items:[
    {id:'profile', href:'profile.html', label:'My Profile / KYC', icon:'user', tag:'P1'},
  ]},
];

/* Favicon — real PCIPL sunburst mark */
(function(){
  var l=document.createElement('link'); l.rel='icon'; l.type='image/png'; l.href='assets/pcipl-mark.png';
  document.head.appendChild(l);
})();

const Shell = {
  init(active, crumbGroup, crumbPage){
    // Sidebar
    let nav = '';
    NAV.forEach(g=>{
      nav += '<div class="group">'+g.group+'</div>';
      g.items.forEach(it=>{
        const tagCls = it.tag==='P1'?'tag-p1':(it.tag==='R2'?'tag-r2':'tag-tbc');
        const tagTitle = it.tag==='P1'?'Phase 1':(it.tag==='R2'?'Release 2':'Phase to be confirmed');
        nav += '<a href="'+it.href+'"'+(it.id===active?' class="active"':'')+'>'+ic(it.icon)+'<span>'+it.label+'</span><span class="tag '+tagCls+'" title="'+tagTitle+'">'+it.tag+'</span></a>';
      });
    });
    document.getElementById('sidebar').innerHTML =
      '<div class="brand"><a href="dashboard.html" class="logo" style="text-decoration:none">'+
      '<div class="mark" style="background:#fff;padding:3px"><img src="assets/pcipl-mark.png" alt="Prakash Chemicals" style="width:100%;height:100%;object-fit:contain"></div><div><div class="t1">Prakash Chemicals</div><div class="t2">Customer Portal</div></div></a></div>'+
      '<nav class="nav">'+nav+'</nav>'+
      '<div class="foot">SAP S/4HANA · C4C Integrated<br>Powered by Ensetu Solutions</div>';

    // Topbar (menu button appears only on narrow screens via CSS)
    document.getElementById('topbar').innerHTML =
      '<button class="iconbtn menubtn" title="Menu" onclick="Shell.toggleNav()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'+
      '<div class="crumb">'+crumbGroup+' <span style="color:var(--gold)">/</span> <b>'+crumbPage+'</b></div>'+
      '<div class="spacer"></div>'+
      '<form class="searchbox" action="documents.html">'+ic('search')+'<input placeholder="Search orders, invoices, documents…"></form>'+
      '<a class="iconbtn" href="pending-actions.html" title="Pending actions">'+ic('bell')+'<span class="dot"></span></a>'+
      '<a class="userchip" href="profile.html"><span class="av">AK</span><div><div class="nm">Anna Kowalski</div><div class="co">ChemTrade Europe GmbH · DE</div></div></a>'+
      '<a class="iconbtn" href="index.html" title="Sign out">'+ic('logout')+'</a>';

    // Backdrop for mobile nav
    var bd=document.createElement('div'); bd.className='navbackdrop'; bd.onclick=Shell.toggleNav;
    document.body.appendChild(bd);
  },
  toggleNav(){
    document.getElementById('sidebar').classList.toggle('open');
    document.querySelector('.navbackdrop').classList.toggle('show');
  },
  foot(){
    return '<div class="pagefoot"><span>Prakash Chemicals International Pvt. Ltd. — Customer Portal</span><span>Prototype · Confidential</span></div>';
  }
};
function badge(cls, txt, icon){return '<span class="badge '+cls+'">'+(icon?ic(icon):'')+txt+'</span>';}

/* Prototype toast: any href="#" control responds instead of doing nothing */
function toast(msg){
  var t=document.getElementById('proto-toast');
  if(!t){t=document.createElement('div');t.id='proto-toast';t.className='toast';document.body.appendChild(t);}
  t.textContent=msg; t.classList.add('show');
  clearTimeout(t._h); t._h=setTimeout(function(){t.classList.remove('show');},2600);
}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href="#"]');
  if(a && !a.hasAttribute('onclick')){e.preventDefault();toast('Prototype: “'+(a.textContent.trim().replace(/\s+/g,' ').slice(0,60))+'” is simulated in this clickable demo.');}
});

/* Prototype form submit: stay on the page, confirm with a toast, reset the form */
function protoSubmit(form,msg){
  toast(msg||'Submitted (simulated in this prototype).');
  try{form.reset();}catch(err){}
  return false;
}
