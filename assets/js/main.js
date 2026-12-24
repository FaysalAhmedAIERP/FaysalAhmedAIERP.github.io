(function(){
  const cfg=window.SITE_CONFIG||{};
  const navToggle=document.querySelector('.nav-toggle');
  const nav=document.querySelector('nav');
  if(navToggle&&nav){
    const closeNav=()=>{nav.classList.remove('open');navToggle.setAttribute('aria-expanded','false');};
    navToggle.addEventListener('click',()=>{
      const isOpen=nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded',String(isOpen));
    });
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav();});
    document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!navToggle.contains(e.target))closeNav();});
    window.addEventListener('resize',()=>{if(window.innerWidth>1160)closeNav();});
    const current=decodeURIComponent(location.pathname.split('/').pop()||'index.html');
    nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===current)a.setAttribute('aria-current','page');});
  }

  function youtubeId(value){
    const s=(value||'').trim(), valid=x=>/^[a-zA-Z0-9_-]{11}$/.test(x||'')?x:'';
    if(valid(s))return s;
    try{
      const u=new URL(s), host=u.hostname.replace(/^(www[.]|m[.])/,'');
      if(host==='youtu.be')return valid(u.pathname.split('/')[1]);
      if(!['youtube.com','youtube-nocookie.com'].includes(host))return '';
      return valid(u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]);
    }catch{return ''}
  }
  const frame=document.getElementById('intro-video'),id=youtubeId(cfg.youtubeUrl);
  if(frame && id){
    frame.src='https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&rel=0';
    frame.hidden=false;document.getElementById('video-placeholder').hidden=true;
  }
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    const target=document.getElementById(a.hash.slice(1));
    if(target?.tagName==='DIALOG'){a.removeAttribute('target');a.onclick=e=>{e.preventDefault();target.showModal()}}
  });
  document.querySelectorAll('dialog button[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  document.querySelectorAll('[data-profile-link]').forEach(a=>{
    const key=a.getAttribute('data-profile-link');
    const href=cfg.profileLinks&&cfg.profileLinks[key];
    if(href){a.href=href;}
    else if(a.hasAttribute('data-optional-profile')){a.hidden=true;}
  });

  const filters=document.querySelectorAll('.filter-btn');
  const books=document.querySelectorAll('.book-card');
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    const f=btn.dataset.filter;books.forEach(card=>card.style.display=(f==='all'||card.dataset.category===f)?'flex':'none');
  }));

  const form=document.getElementById('contact-form');
  if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent(d.get('subject')||'Professional enquiry via FaysalAhmedAIERP.com');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\n${d.get('message')}`);location.href=`mailto:faysalahmedphd@gmail.com?cc=faysalahmedapumscit@gmail.com&subject=${subject}&body=${body}`;});}
})();
