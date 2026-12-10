// MCM Estate Services: shared behaviour for every page.
{
  const $=id=>document.getElementById(id);

  // header: transparent over the opening photo, solid after scrolling
  const hdr=$('hdr');
  if(hdr){
    const onScroll=()=>hdr.classList.toggle('solid',document.body.classList.contains('solid-head')||window.scrollY>window.innerHeight*0.3);
    addEventListener('scroll',onScroll,{passive:true});onScroll();
  }

  // mobile menu
  const mbtn=$('menu-btn'),mnav=$('mnav');
  if(mbtn&&mnav){
    const set=open=>{mnav.hidden=!open;mbtn.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);};
    mbtn.addEventListener('click',()=>set(mnav.hidden));
    mnav.addEventListener('click',e=>{if(e.target.closest('a'))set(false);});
    addEventListener('keydown',e=>{if(e.key==='Escape'&&!mnav.hidden){set(false);mbtn.focus();}});
  }

  // home page slideshow
  const slides=[...document.querySelectorAll('.slide')],dots=[...document.querySelectorAll('.dots button')],cap=$('cap');
  if(slides.length>1){
    let cur=0,timer=null;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    const show=i=>{cur=i;slides.forEach((s,k)=>s.classList.toggle('on',k===i));dots.forEach((d,k)=>d.setAttribute('aria-current',k===i?'true':'false'));if(cap)cap.textContent=slides[i].dataset.cap;
      slides[i].querySelectorAll('img[loading=lazy]').forEach(im=>im.loading='eager');};
    const auto=()=>{clearInterval(timer);if(!still)timer=setInterval(()=>show((cur+1)%slides.length),7000);};
    dots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);auto();}));
    addEventListener('load',()=>slides.forEach(s=>s.querySelectorAll('img').forEach(im=>im.loading='eager')));
    auto();
  }

  const yr=$('yr');if(yr)yr.textContent=new Date().getFullYear();

  // gentle reveal as sections scroll into view, and stats that count up
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!still&&'IntersectionObserver' in window){
    const sel='main h2,.pillars>div,.cards>.card,.split .tx>*,.places>.place,.stats .wrap>div,.faq>div,.steps li,.svc,.tmini>div,#inq,.pfeat li';
    const els=[...document.querySelectorAll(sel)].filter(e=>!e.closest('.hero,.phero'));
    const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{rootMargin:'0px 0px -8% 0px'});
    els.forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(e.parentElement&&e.parentElement.children.length>1?[...e.parentElement.children].indexOf(e)%4*90:0)+'ms';io.observe(e);});
    const nums=document.querySelectorAll('[data-count]');
    const co=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;co.unobserve(en.target);const b=en.target,n=+b.dataset.count,pre=b.dataset.prefix||'',suf=b.dataset.suffix||'';const t0=performance.now();
      const step=t=>{const k=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-Math.pow(1-k,3)));b.textContent=pre+v+suf;if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);}),{threshold:.6});
    nums.forEach(b=>co.observe(b));
  }

  // consultation form (home page)
  const form=$('inq'),sent=$('sent');
  function prefill({tier,needs,message}){
    const t=$('tier');if(t&&tier&&[...t.options].some(o=>o.value===tier))t.value=tier;
    if(needs)document.querySelectorAll('input[name=needs]').forEach(x=>{x.checked=needs.includes(x.value);});
    const m=$('msg');if(m&&message)m.value=message;
  }
  document.querySelectorAll('[data-tier]').forEach(a=>a.addEventListener('click',()=>prefill({tier:a.dataset.tier})));
  if(form){
    // arriving from a service page: index.html?need=Estate&tier=Premier#contact
    const q=new URLSearchParams(location.search);
    let message='';try{message=sessionStorage.getItem('mcm-msg')||'';sessionStorage.removeItem('mcm-msg');}catch(_){}
    if(q.get('need')||q.get('tier')||message)prefill({tier:q.get('tier'),needs:q.getAll('need'),message});
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      const fd=new FormData(form);
      if(!/your-form-id/.test(form.action)){
        try{
          const r=await fetch(form.action,{method:'POST',body:fd,headers:{Accept:'application/json'}});
          if(!r.ok)throw 0;
          form.reset();sent.textContent='Thank you. Chris has your request and will be in touch personally.';sent.hidden=false;return;
        }catch(_){}
      }
      const body=['Name: '+fd.get('name'),'Telephone: '+(fd.get('phone')||''),'Email: '+fd.get('email'),'Property: '+fd.get('area'),'Interest: '+fd.get('tier'),'Needs: '+fd.getAll('needs').join(', '),'Best time: '+(fd.get('best_time')||''),'',fd.get('message')||''].join('\n');
      const href='mailto:chris.m.milu@gmail.com?subject='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(body);
      sent.textContent='';
      sent.append('Your email app should open with this enquiry ready to send. If it does not, please write to chris.m.milu@gmail.com or call (561) 555-0187. ');
      const a=document.createElement('a');a.href=href;a.textContent='Open the email draft';sent.append(a);
      sent.hidden=false;
      location.href=href;
    });
  }

  /* ---------- digital concierge ---------- */
  const chat=$('chat'),log=$('log'),sugg=$('sugg'),cform=$('chatform'),cin=$('chatin'),launch=$('launch');
  if(chat&&launch){
    const turns=[];let busy=false,started=false;
    const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
    const scroll=()=>{log.scrollTop=log.scrollHeight;};
    const setSugg=list=>{sugg.textContent='';(list||[]).slice(0,3).forEach(s=>{const b=el('button','chip',s);b.type='button';b.onclick=()=>send(s);sugg.append(b);});};
    const openChat=q=>{
      chat.hidden=false;launch.setAttribute('aria-expanded','true');
      if(!started){started=true;log.append(el('div','msg bot',"Hi, I'm Q, MCM's AI assistant. Ask me anything about your home, your season or our services: moves, trip planning, getting the house ready before you arrive, hurricane prep and more."));
        setSugg(['Ready the house before we arrive','Help with a cross-country move','Hurricane and storm prep']);}
      if(q)send(q);else cin.focus();
    };
    const closeChat=()=>{chat.hidden=true;launch.setAttribute('aria-expanded','false');launch.focus();};
    launch.onclick=()=>openChat();
    $('xchat').onclick=closeChat;
    chat.addEventListener('keydown',e=>{if(e.key==='Escape')closeChat();});
    document.querySelectorAll('[data-ask]').forEach(b=>b.addEventListener('click',()=>openChat(b.dataset.ask)));
    cin.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();cform.requestSubmit();}});
    cform.addEventListener('submit',e=>{e.preventDefault();const v=cin.value.trim();if(v){cin.value='';send(v);}});

    const recCard=r=>{
      const c=el('div','rec');
      c.append(el('div','k','Our suggestion'),el('h4','',r.tier));
      if(r.reason)c.append(el('p','',r.reason));
      if(r.services&&r.services.length){const t=el('div','tags');r.services.forEach(s=>t.append(el('span','',s)));c.append(t);}
      const b=el('button','btn','Request a consultation about this');b.type='button';
      b.onclick=()=>{
        const said=turns.filter(t=>t.role==='user').map(t=>'• '+t.content).join('\n');
        const message='From my conversation with your digital concierge:\n'+said+(r.reason?'\n\nSuggested: '+r.tier+'. '+r.reason:'');
        if(form){
          prefill({tier:r.tier,needs:r.services||[],message});
          if(matchMedia('(max-width:700px)').matches)closeChat();
          $('contact').scrollIntoView({behavior:'smooth'});
          setTimeout(()=>$('name').focus({preventScroll:true}),600);
        }else{
          try{sessionStorage.setItem('mcm-msg',message);}catch(_){}
          const p=new URLSearchParams();p.set('tier',r.tier);(r.services||[]).forEach(s=>p.append('need',s));
          location.href='index.html?'+p.toString()+'#contact';
        }
      };
      c.append(b);return c;
    };

    // Q answers through /api/concierge on the live site; without it, from the built-in answers in q-offline.js.
    let sampler;
    const getSampler=async()=>{
      if(sampler!==undefined)return sampler;
      sampler=($('concierge-kb')&&window.claude&&window.claude.use)?await window.claude.use('sample'):null;
      return sampler;
    };
    const ask=async()=>{
      const s=await getSampler();
      if(s){
        const kb=$('concierge-kb').textContent;
        return await s.json([{role:'user',content:kb+'\n\nAcknowledge, then the conversation begins.'},{role:'assistant',content:'Understood.'},...turns],{cache:false});
      }
      try{
        const r=await fetch('/api/concierge',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:turns})});
        if(!r.ok)throw new Error('http '+r.status);
        return await r.json();
      }catch(e){
        if(window.mcmOffline)return window.mcmOffline(turns[turns.length-1].content);
        throw e;
      }
    };

    async function send(text){
      if(busy)return;busy=true;setSugg([]);
      turns.push({role:'user',content:text});
      log.append(el('div','msg me',text));
      const wait=el('div','msg bot wait','One moment…');log.append(wait);scroll();
      try{
        const d=await ask();
        const reply=(d&&typeof d.reply==='string'&&d.reply)||'Thank you. Chris would be glad to help with that directly.';
        wait.className='msg bot';wait.textContent=reply;
        turns.push({role:'assistant',content:reply});
        const r=d&&d.recommendation;
        if(r&&r.show&&r.tier&&r.tier!=='Not sure yet')log.append(recCard(r));
        setSugg(Array.isArray(d&&d.suggestions)?d.suggestions:[]);
      }catch(e){
        turns.pop();
        wait.className='msg bot';
        wait.textContent='I could not answer just now. Please try again in a moment, email chris.m.milu@gmail.com, or use the consultation form.';
      }
      busy=false;scroll();
    }
  }
}
