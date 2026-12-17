const WHATSAPP='918871866088', CALL='+919752043256', EMAIL='reportingskill738@gmail.com';
const WA_URL=`https://wa.me/${WHATSAPP}`;
const WA_MESSAGE='Hello, I want to know about Medical Reporting Skill courses.';
const WA_LINK=`${WA_URL}?text=${encodeURIComponent(WA_MESSAGE)}`;

const icon={wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M8.5 8.2c.4 2.5 2.8 4.9 5.3 5.3l1.2-1.2 2 1c-.2 1.3-1.2 2-2.5 2-3.7-.4-7.4-4.1-7.8-7.8 0-1.3.7-2.3 2-2.5l1 2-1.2 1.2Z"/></svg>',call:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5 9.2 3l2 4.6-2 1.6a14 14 0 0 0 5.6 5.6l1.6-2 4.6 2-.5 2.6a2 2 0 0 1-2 1.6A15.5 15.5 0 0 1 5 5.5a2 2 0 0 1 1.6-2Z"/></svg>',mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',sms:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v12H9l-5 3V5Z"/><path d="M8 9h8M8 13h5"/></svg>'};
const nav=[['Home','index.html'],['About','info.html'],['Courses','courses.html'],['Eligibility','eligibility.html'],['Placement','placement.html'],['Gallery','gallery.html'],['Contact','contact.html']];
document.getElementById('header').innerHTML=`<header class="header"><div class="nav wrap"><a class="brand" href="index.html" aria-label="HCLT Medical Reporting Skill home"><b>HCLT</b><span class="brand-text"><strong class="brand-title">MEDICAL REPORTING SKILL <i>•</i> DISCHARGE SUMMARY MAKER <i>•</i> MEDICAL CODING</strong><small class="brand-tagline">TRAINING <i>•</i> LEARNING <i>•</i> CAREER</small></span></a><button class="menu" id="menu" aria-label="Toggle menu" aria-expanded="false">☰</button><nav id="nav">${nav.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}<a class="nav-cta" href="contact.html">Enquire <span>↗</span></a></nav></div></header>`;

// Shared workplace visual directly below the navigation on every page.
const headerHost = document.getElementById('header');
if (headerHost && !document.getElementById('workplace-masthead')) {
  headerHost.insertAdjacentHTML('afterend', `
    <section class="workplace-masthead" id="workplace-masthead" aria-label="Healthcare documentation workplace photos">
      <img id="masthead-photo" alt="Healthcare documentation professional working at a computer">
      <div class="masthead-overlay"></div>
      <div class="masthead-copy">
        <span>MEDICAL REPORTING SKILL, DISCHARGE SUMMARY MAKER (Take skill & do work like me work from home and also in office you can do work at anywhere)</span>
        <strong>Professional skills for healthcare documentation</strong>
        <small>Medical-reporting · Medical-Discharge summary-maker· Medical-Coding</small>
      </div>
      <span class="masthead-caption">Real workplace stock photography</span>
    </section>`);
}


document.getElementById('footer').innerHTML=`
<footer class="footer">
  <div class="wrap footer-grid">

    <div>
      <a class="brand footer-brand" href="index.html">
        <b>HCLT</b>
        <span class="brand-text">
          <strong class="brand-title">MEDICAL REPORTING SKILL</strong>
          <small class="brand-tagline">TRAINING • LEARNING • CAREER</small>
        </span>
      </a>
      <p>Medical Reporting, Discharge summary maker, Medical Coding and healthcare documentation training.</p>
    </div>

    <div>
      <h3>Explore</h3>
      ${nav.map(([n,u])=>`<a href="${u}">${n}</a>`).join('')}
    </div>

    <div>
      <h3>Contact</h3>
      <a href="tel:${CALL}">Calling Number: +91 97520 43256</a>
      <a href="mailto:${EMAIL}">${EMAIL}</a>
      <a href="${WA_LINK}" target="_blank" rel="noopener noreferrer">
        WhatsApp us: +91 8871866088
      </a>
    </div>

  </div>

  <div class="copyright">
    © ${new Date().getFullYear()} Medical Reporting Skill. All rights reserved.
  </div>
</footer>

<aside class="floating" aria-label="Quick contact">

  <a class="float wa"
     href="${WA_LINK}"
     target="_blank"
     rel="noopener noreferrer"
     aria-label="WhatsApp">
     ${icon.wa}
     <span>WhatsApp</span>
  </a>

  <a class="float sms" href="tel:${CALL}" aria-label="Call">
    ${icon.call}
    <span>Call</span>
  </a>

  <a class="float email" href="mailto:${EMAIL}?subject=Course%20enquiry" aria-label="Email">
    ${icon.mail}
    <span>Email</span>
  </a>

</aside>`;

const menu=document.getElementById('menu'),navEl=document.getElementById('nav');menu.addEventListener('click',()=>{let o=navEl.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'×':'☰'});
const courses=[['Medical Reporting','Structured medical reports, diagnostic documentation and discharge summaries.'],['Medical Coding','Introduction to diagnosis and procedure coding concepts.'],['Medical Data Executive','Healthcare Documenting, terminology and accurate documentation.'],['Medical Summarizer','Organising health records into concise structured summaries.'],['Medical Writing','Clear healthcare content and professional medical documents.'],['Hospital Documentation','Patient histories, records and discharge-summary workflows.']];
const grid = document.getElementById('course-cards');

if (grid && grid.children.length === 0) {
    grid.innerHTML = courses.map((c, i) => `
        <article class="course-card">
            <div class="course-number">0${i + 1}</div>
            <h3>${c[0]}</h3>
            <p>${c[1]}</p>
            <a href="contact.html">Ask about this course ↗</a>
        </article>
    `).join('');
}

const form=document.getElementById('enquiry');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const text=encodeURIComponent(`MEDICAL REPORTING SKILL - WEBSITE ENQUIRY\nName: ${d.get('name')}\nEmail: ${d.get('email')||'Not provided'}\nPhone: ${d.get('phone')||'Not provided'}\nInterested in: ${d.get('interest')}\nMessage: ${d.get('message')}`);const status=document.getElementById('form-status');status.textContent = 'WhatsApp is opening with your enquiry. Review the message and press Send.';const waLink=`${WA_URL}?text=${text}`;const opened=window.open(waLink,'_blank');if(!opened){window.location.assign(waLink);}});
// Slideshow: page-specific stock-photo collection, five-second interval, soft fade, keyboard and button controls.
// Add the same large workplace slideshow to every page, not only the Gallery page.
if(!document.getElementById('slider')){const main=document.querySelector('main');if(main){const section=document.createElement('section');section.className='section wrap shared-gallery';section.innerHTML=`<div class="section-head"><span class="eyebrow">WORKPLACE PHOTO SHOWCASE</span><h2>Inside modern <em>healthcare documentation workplaces.</em></h2><p>A curated set of real professional workplace photographs, changing with a gentle fade transition.</p></div><div class="slider" id="slider"><img id="slide-image" alt="Professional healthcare documentation workplace"><div class="slide-shade"></div><div class="slide-copy"><span>MEDICAL REPORTING SKILL</span><h2 id="slide-title">Professional healthcare documentation</h2><p id="slide-desc">Real workplace stock photography.</p></div><button class="arrow prev" id="prev" aria-label="Previous image">‹</button><button class="arrow next" id="next" aria-label="Next image">›</button><div class="slide-tools"><button id="toggle">Ⅱ Pause</button><span id="counter">01 / 3</span></div><div class="progress"><i id="progress"></i></div></div>`;main.appendChild(section);}}

// Real stock photographs load from Unsplash and require an internet connection.
const mastheadImg = document.getElementById('masthead-photo');
if (mastheadImg) {
  const mastheadPhotos = window.workPhotos || [];
  let mastheadIndex = 0;
  const showMasthead = (n) => {
    if (!mastheadPhotos.length) return;
    mastheadIndex = (n + mastheadPhotos.length) % mastheadPhotos.length;
    const photo = mastheadPhotos[mastheadIndex];
    mastheadImg.classList.add('is-fading');
    mastheadImg.onload = () => requestAnimationFrame(() => mastheadImg.classList.remove('is-fading'));
    mastheadImg.onerror = () => { mastheadImg.classList.remove('is-fading'); mastheadImg.alt = 'Workplace photograph could not be loaded. Check your internet connection.'; };
    mastheadImg.src = photo.local;
  };
  showMasthead(0);
  setInterval(() => showMasthead(mastheadIndex + 1), 7000);
}

const img=document.getElementById('slide-image');if(img){const photos=window.workPhotos||[];let i=0,paused=false,timer=null;const title=document.getElementById('slide-title'),desc=document.getElementById('slide-desc'),counter=document.getElementById('counter'),bar=document.getElementById('progress'),toggle=document.getElementById('toggle');const show=n=>{if(!photos.length)return;i=(n+photos.length)%photos.length;const p=photos[i];img.classList.add('fade');img.onload=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>img.classList.remove('fade')));img.onerror=()=>{img.classList.remove('fade');};img.src=p.local;title.textContent=p.title;desc.textContent=p.description;counter.textContent=String(i+1).padStart(2,'0')+' / '+photos.length;bar.style.width=((i+1)/photos.length*100)+'%'};const stop=()=>{if(timer)clearInterval(timer);timer=null};const play=()=>{stop();if(!paused)timer=setInterval(()=>show(i+1),5000)};document.getElementById('prev').addEventListener('click',()=>{show(i-1);play()});document.getElementById('next').addEventListener('click',()=>{show(i+1);play()});toggle.addEventListener('click',()=>{paused=!paused;toggle.textContent=paused?'▶ Play':'Ⅱ Pause';play()});document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){show(i+1);play()}if(e.key==='ArrowLeft'){show(i-1);play()}if(e.key===' '&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){e.preventDefault();paused=!paused;toggle.textContent=paused?'▶ Play':'Ⅱ Pause';play()}});show(0);play();}
