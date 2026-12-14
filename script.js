const IM={
 "vr": "assets/vr.webp",
 "hands": "assets/hands.webp",
 "me": "assets/me.webp",
 "grad": "assets/grad.webp",
 "cert1": "assets/cert1.webp",
 "cert2": "assets/cert2.webp",
 "tools": "assets/tools.webp",
 "ctrlz": "assets/ctrlz.webp",
 "fl1": "assets/fl1.webp",
 "fl2": "assets/fl2.webp",
 "fl3": "assets/fl3.webp",
 "fl4": "assets/fl4.webp",
 "fl5": "assets/fl5.webp",
 "fl6": "assets/fl6.webp",
 "g1": "assets/g1.webp",
 "g2": "assets/g2.webp",
 "g3": "assets/g3.webp",
 "g4": "assets/g4.webp",
 "g5": "assets/g5.webp",
 "g6": "assets/g6.webp",
 "r1": "assets/r1.webp",
 "r2": "assets/r2.webp",
 "r3": "assets/r3.webp",
 "r4": "assets/r4.webp",
 "r5": "assets/r5.webp",
 "r6": "assets/r6.webp",
 "k1": "assets/k1.webp",
 "k2": "assets/k2.webp",
 "k3": "assets/k3.webp",
 "k4": "assets/k4.webp",
 "k5": "assets/k5.webp",
 "k6": "assets/k6.webp",
 "m1": "assets/m1.webp",
 "m2": "assets/m2.webp",
 "m3": "assets/m3.webp",
 "m4": "assets/m4.webp",
 "m5": "assets/m5.webp",
 "l1": "assets/l1.webp",
 "l2": "assets/l2.webp",
 "l3": "assets/l3.webp",
 "l4": "assets/l4.webp",
 "l5": "assets/l5.webp",
 "l6": "assets/l6.webp",
 "l7": "assets/l7.webp",
 "l8": "assets/l8.webp",
 "l9": "assets/l9.webp",
 "br1": "assets/br1.webp",
 "br2": "assets/br2.webp",
 "br3": "assets/br3.webp",
 "gasly": "assets/gasly.webp",
 "mag1": "assets/mag1.webp",
 "mag2": "assets/mag2.webp",
 "mag3": "assets/mag3.webp",
 "logo": "assets/logo.png",
 "av": "assets/av.png"
};
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const img=(k,alt='')=>`<img src="${IM[k]}" alt="${alt}" loading="lazy">`;
$('#lgo').src=IM.logo;$$('img[data-k]').forEach(i=>{i.src=IM[i.dataset.k]});
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* data */
const SV=[['Logo & Brand Identity Design','A logo is your first handshake. I craft marks that are memorable, versatile, and built to represent your brand at every touchpoint.',['Custom logo design','Brand guidelines & colour palette','Typography system','Brand stationery suite','Social media branding kit']],
['Marketing & Promotional Design','Eye-catching flyers and posters designed to stop the scroll and drive action — for events, campaigns, launches, and more.',['Event & promo flyers','social media graphics','Posters (print & digital)','Banners & billboards','Campaign visual packs']],
['Product-Packaging Design','From blueprint dieline to final shelf-ready result. I design packaging that communicates quality, earns trust, and creates powerful shelf presence.',['Dieline/ blueprint creation','Box packaging','Label & wrapper design','3D product mockups','Banners & billboards']],
['Social Media Management','Visibility isn’t luck—it’s strategy. I build social presences that are consistent, engaging, and designed to turn scrollers into loyal clients.',['Short-form video editing & cover','Copy, script & content writing','Community Management & Engagement:','Content Strategy & Calendar Planning:','Custom Brand Templates']],
['Editorial/ Publication Design','Great content deserves great structure. I design layouts that are clean, readable, and crafted to guide your audience effortlessly from the first page to the last.',['Magazine & publication focus','Multi-page flyers & booklets','Reports, whitepapers & pitch decks','E-book & brochures','Lookbooks & catalogs']],
['UI/UX Design','Clarity is the ultimate interface. I design digital experiences that are user-first, purposeful, and built to feel natural at every step.',['Landing page & hero sections','Mobile & apps Ui']]];
$('#sg').innerHTML=SV.map(([t,p,l],i)=>`<div class="sc tl r" style="--d:${i%3*.12}s"><h3>${t}</h3><p>${p}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
const MQ=[['Social Media Design & Management','Creative Direction','Publication Design','Brand Strategist'],['User Research','UI Design','Email Marketing Design','Marketing & Promotional Design','Product Package Design']];
const mqh=(a,i)=>`<div class="mq" data-dir="${i?1:-1}"><div>${[...a,...a,...a,...a].map(x=>`<span>${x}</span>`).join('')}</div></div>`;
$('#mqs').innerHTML=mqh(MQ[0],0)+mqh(MQ[1],1);$('#mqs2').innerHTML=mqh(MQ[0],0)+mqh(MQ[1],1);
const AP1=['<b>1. Clarify the Goal & Audience Every asset starts with one question:</b> What should the viewer feel, understand, and do next? Before touching layout or color, I define the primary call-to-action, target audience, and where the piece will live (feed, print, billboard, or inbox).','<b>2. Build the Information:</b> Hierarchy People scan before they read. I organize headlines, offers, dates, and contact details into modular visual zones—using typography scale, contrast, and whitespace so the core message lands in under three seconds.','<b>3. Anchor in Brand Identity Consistency builds trust:</b> Whether working within an established brand guide or crafting a campaign look from scratch, I align color palettes, font pairings, and imagery so every flyer, banner, and social post feels unmistakably cohesive.','<b>4. Optimize for Format & Real-World Context:</b> A design only works if it performs in its actual environment. I adapt layouts for mobile legibility, print bleed and resolution, and realistic mockup presentation—ensuring the final deliverable looks sharp both on screen and in hand.'];
const AP2=['<b>1. Structure Before Decoration: S</b>tart by organizing the information hierarchy, grids, and visual flow before getting attached to decorative extras. Clean spacing, clear contrast, and deliberate alignment do the heavy lifting so a layout feels intentional rather than crowded.','<b>2. Purpose-Driven Formatting:</b> Every screen, page, or flyer has a specific job—whether that’s guiding a user through a quick action, presenting key points clearly, or giving a product a distinct shelf presence. Adapting the format to the medium and the audience instead of forcing a one-size-fits-all template.','<b>3. Brand Consistency With Room to Adapt:</b> Strong color discipline, typographic hierarchy, and repeatable visual rules keep a brand recognizable across touchpoints. At the same time, I iterate across bright, dark, editorial, and product-focused directions until the visual system fits the exact message.','<b>4. Optimize for Format & Real-World Context:</b> A design only works if it performs in its actual environment. I adapt layouts for mobile legibility, print bleed and resolution, and realistic mockup presentation—ensuring the final deliverable looks sharp both on screen and in hand.'];
const fig=(k,c)=>`<figure class="r rz" style="--d:${Math.random()*.3}s">${c?`<figcaption>${c}</figcaption>`:''}${img(k)}</figure>`;
const kit=(t,txt,ks)=>`<div class="r"><h3 class="gt">${t}</h3><div class="gal"><div class="gl">${txt}</div><div class="gi">${ks.map(k=>fig(k)).join('')}</div></div></div>`;
const about=(h,b)=>`<b>${h}</b>${b}`;
const W=[
`<div class="blk2"><span class="pill r"><b>01</b>Marketing &amp; promotional materials</span><p class="lead r" style="margin-top:34px;max-width:760px">Marketing design isn’t decoration—it’s communication with a deadline. I combine <b>clear visual hierarchy, brand consistency, and conversion-focused layouts</b> to turn everyday promotions into assets that capture attention and drive action. <b>Below is the approach taken with every design</b></p><div class="ap">${AP1.map(x=>`<p class="r">${x}</p>`).join('')}</div>
<h3 class="gt r">Marketing &amp; promotional materials (Flyers &amp; Posters</h3><div class="gal"><div class="gl"><p>“My flyer design style blends bold typography, striking imagery, and thoughtful layouts to create visuals that capture attention and communicate clearly. I focus on strong visual hierarchy, balanced compositions, and purposeful colour combinations, ensuring every design is not just aesthetically pleasing but memorable and effective.”</p><p style="text-align:right">-Isaiah Ochi</p></div><div class="gi">${[['fl1','1. Aurion Gas Plant'],['fl2','1. Adorned Beauty wig sale'],['fl3','1. Pjay’s capcut/AM course flyer'],['fl4','1. Looks by Artistry'],['fl5','1. Aurion Gas Plant'],['fl6','1. MMS Signature look']].map(([k,c])=>fig(k,c)).join('')}</div></div></div>`,
`<div class="blk2"><span class="pill r"><b>02</b>Social Media Designs</span><p class="lead r" style="margin-top:34px;max-width:760px">My approach to design sits at the intersection of <b>clarity, consistency structure, and practical storytelling</b>. Whether I’m putting together an editorial layout, building a brand identity, designing packaging, or mapping out a mobile product flow, I focus on making complex or everyday information easy to read, trust, and act on. <b>Below is the approach taken with every design</b></p><div class="ap">${AP2.map(x=>`<p class="r">${x}</p>`).join('')}</div>
${kit('Social Media Design Kit for Gee-Gadgetz',`${about('About The Brand?','<p>Gee-Gadgetz is a contemporary retail brand specializing in cutting-edge tech, smart devices, and lifestyle accessories. The objective of this project was to develop a cohesive, high-energy social media visual identity and launch campaign that resonates deeply with Gen Z, young professionals, and tech enthusiasts. The campaign bridges the gap between everyday utility and high-octane lifestyle marketing, positioning tech products not just as tools, but as essential catalysts for an active, trendy, and optimized.</p>')}${about('Design Description?','<p>Designed six bold, energetic social media campaign flyers for Gee-Gadgetz, combining vibrant colours, dynamic imagery, and product-focused visuals to promote tech products and drive customer engagement.</p>')}`,['g1','g2','g3','g4','g5','g6'])}
${kit('Social Media Design Kit for Roomlink',`${about('About The Brand?','<p>RoomLink is a housing platform designed to make apartment searching faster, safer, and more transparent. This campaign poster was created to communicate the platform’s value proposition in a clear and visually appealing way.</p>')}${about('Design Description?','<p>The design focuses on three key objectives: Building trust through verified property listings. Highlighting convenience with direct landlord communication. Encouraging user adoption through a clean mobile-first presentation. The layout uses a structured information hierarchy, bold typography, and strategic use of white space to guide viewers through the platform’s benefits. A friendly human element was introduced to create relatability, while the mobile app interface serves as proof of functionality and ease of use. Design Approach Clean and modern aesthetic Brand-focused blue color scheme Clear visual hierarchy Conversion-driven call-to-action Mobile app-centered.</p>')}`,['r1','r2','r3','r4','r5','r6'])}
${kit('Social Media Design Kit for KD Solar',`${about('About The Brand?','<p>KD Solar Wave is a renewable energy company specializing in residential solar solutions in Lagos, Nigeria. Proficient in installation and sales of solar panels, battery and inverter.</p>')}${about('Design Description?','<p>This project focused on creating a cohesive, professional, and conversion-driven flyer design that effectively communicates the brand’s value proposition.</p><p>The Challenge: The original marketing materials suffered from visual clutter, inconsistent typography, poor hierarchy, and information overload. The Solution I developed a clean, modern flyer design that emphasizes. Strategic Visual Hierarchy — Guiding viewers from the bold "Power" headline through services to a clear call-to-action Harmonious.</p>')}`,['k1','k2','k3','k4','k5','k6'])}
${kit('Social Media Design Kit for MMS Style',`${about('About The Brand?','<p>Mr. Mayor Styles, a fashion brand dedicated to providing stylish, quality clothing at accessible prices.</p>')}${about('Design Description?','<p>The objective was to create a cohesive visual campaign that highlights the brand’s product offerings while communicating themes of confidence, affordability, elegance, and modern fashion. Design Approach The visual direction combines clean layouts, bold headlines, lifestyle imagery, and a warm color palette dominated by orange, black, and neutral tones. These elements were selected to evoke energy, sophistication, and trust while maintaining strong brand recognition.</p>')}`,['m1','m2','m3','m4','m5'])}</div>`,
`<div class="blk2"><span class="pill r"><b>03</b>Logo &amp; Brand Design</span><p class="lead r" style="margin-top:34px;max-width:760px">For me, a logo isn’t just artistic mark—it’s the visual anchor of a brand. A strong logo needs to communicate what a business stands for in a split second, stay memorable, and work reliably everywhere from a mobile app icon to large-format signage. <b>Below is the approach taken with every design</b></p><div class="ap">${AP2.map(x=>`<p class="r">${x}</p>`).join('')}</div>
<div class="top r"><div><h3 class="gt">Logofolio</h3><div class="gl" style="min-height:340px"><p>For me, a logo isn’t just an artistic mark—it’s the visual anchor of a brand. A strong logo needs to communicate what a business stands for in a split second, stay memorable, and work reliably everywhere from a mobile app icon to large-format signage.</p><p style="text-align:right">-Isaiah Ochi</p></div></div>
<div class="lg">${[['l1','Runam Logistic'],['l2','Ozuboko-Ama Student Union'],['l3','H&M Cybersecurity'],['l4','BID Comic Studio.'],['l5','Rector Construction'],['l6','Paws Pet Shop'],['l7','BOOP-Pet Boutique'],['l8','Excel Technologies'],['l9','Mundan fashion']].map(([k,n])=>`<figure class="r rz" style="--d:${Math.random()*.3}s">${img(k,n)}${n}</figure>`).join('')}</div></div>
<h3 class="gt r">Brand Respresentation</h3><div class="br">${['br1','br2','br3'].map((k,i)=>`<div class="r rz" style="--d:${i*.15}s">${img(k)}</div>`).join('')}</div>
<div class="gs r"><div><h3 class="gt" style="padding:0 0 18px">UI/UX Designs for Gasly</h3><div class="gl"><p>Gasly is a mobile sales, inventory, and cash-flow tracking app built for cooking-gas businesses ("Every kilo, accounted for."). Featuring a dark charcoal and vibrant flame-orange UI, it pairs quick 4-digit PIN security with a real-time daily dashboard (tracking cash vs. bank balances, sales, losses like valve leakage, weekly performance, and recent transactions) and a fast checkout flow for cylinder sizes (6kg, 12.5kg, 25kg, 50kg), quantities, and payment methods (Cash, Transfer, POS) &amp; others.</p></div></div>${img('gasly','Gasly app screens')}</div></div>`];
$('#wks').innerHTML=W.join('');
const EC=[['mag1','The Nigerian Artist Who Quietly Become Part Of American History.','Njideka Akunyili Crosby, daughter of late Prof. Dora Akunyili and Prof. Chike Akunyili, has created the first official joint portrait of Barack and Michelle Obama…'],['mag2','US Gives $15,000 Grant to Reserve Ancient Lejja iron Smelting Site In Enugu.','There’s a patch of red earth in Nsukka that’s been keeping a secret for four millennia. Long before empires had names, before iron was a word anyone in Europe would have recognised,'],['mag3','Joseph Okechukwe And Movie Icon Pete Edochie Lead Epic Drama Properties Of The Gods.','Lagos, Nigeria — After an eight-year hiatus from filmmaking, acclaimed Nollywood actor, writer, director and producer, Joseph Okechukwu, popularly known as King Joe Okechukwu…']];
$('#ec').innerHTML=EC.map(([k,t,p],i)=>`<article class="r tl" style="--d:${i*.15}s">${img(k,t)}<h3>${t}</h3><small>MAGAZINE PUBLICATION</small><p>${p}</p><a href="https://mag.artmatazzmedia.com" target="_blank" rel="noopener">Read more: https://mag.artmatazzmedia.com</a></article>`).join('');
const TS=[['Isaiah completely transformed our brand. The logo & CRM UI system he designed is now our biggest asset — clients recognize us everywhere. His attention to detail is second to none and allows me to easily track every sale.','Uchenna Ochi<br>CEO, Gasly. Lagos'],['Working with Isaiah completely transformed our social media presence. Every flyer balances sharp typography, clean visual hierarchy, and bold brand colors that stop people mid-scroll and clearly communicate our value.','B. Solomon<br>CEO, Roomlink. Imo.'],['Our event flyers went viral on Instagram — Isaiah knows how to design for the digital space. Fast turnaround, incredible quality. He’s our go-to designer for everything.','Signal Forte team<br>TML, Signal Forte. PH']];
$('#tg').innerHTML=TS.map(([p,s],i)=>`<div class="tc r" style="--d:${i*.15}s"><div><img src="${IM.av}" alt="">${'<p>'+p+'</p>'}</div><small>${s}</small></div>`).join('');
$$('.wk img,.ec img,.br img,.lg img,.gs img').forEach(i=>i.dataset.zoom=1);
/* split headings */
$$('.sp').forEach(h=>{let k=0;const w=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const s=document.createElement('span');s.className='wd';s.innerHTML=`<i style="--k:${k++}">${t}</i>`;f.append(s)});c.replaceWith(f)}else w(c)});w(h);h.classList.add('r')});
/* pf letters */
$('#pfs').innerHTML=[...'PORTFOLIO'].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('');
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -6% 0px'});
const watch=()=>$$('.r:not(.in)').forEach(e=>io.observe(e));watch();
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,n=+el.dataset.n;let i=0;const t=setInterval(()=>{i+=Math.max(1,n/36|0);if(i>=n){i=n;clearInterval(t)}el.textContent=i+'+'},35);co.unobserve(el)}),{threshold:.8});$$('[data-n]').forEach(e=>co.observe(e));
/* loader */
let p=0;const ln=$('#ldn'),lt=setInterval(()=>{p+=Math.ceil(Math.random()*9);if(p>=100){p=100;clearInterval(lt);setTimeout(()=>{$('#ld').classList.add('go');document.body.classList.add('ok')},250)}ln.textContent=p},40);
/* cursor, progress, nav */
const c1=$('#c1'),c2=$('#c2');let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;c1.style.transform=`translate(${mx}px,${my}px)`;c2.classList.toggle('h',!!e.target.closest('a,button,select,[data-zoom],.pl'))});
let sy=scrollY,vel=0,lastY=scrollY;
const nv=$('#nv'),bar=$('#bar'),links=$$('.pl a');
const secs=links.map(a=>$(a.getAttribute('href')));
addEventListener('scroll',()=>{const y=scrollY;nv.classList.toggle('hid',y>lastY&&y>500);vel=y-lastY;lastY=y;bar.style.width=(y/(document.body.scrollHeight-innerHeight)*100)+'%';
secs.forEach((s,i)=>{const r=s.getBoundingClientRect();links[i].classList.toggle('on',r.top<innerHeight*.4&&r.bottom>innerHeight*.4)})},{passive:true});
/* marquees speed with scroll */
const mq=$$('.mq div').map((d,i)=>({d,x:0,dir:+d.parentNode.dataset.dir}));
/* magnetic + tilt + parallax */
$$('[data-m]').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
$('.wl').addEventListener('click',()=>scrollTo({top:innerHeight}));
document.addEventListener('pointermove',e=>{const t=e.target.closest('.tl');if(!t||RM)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`;t.style.transition='transform .1s'});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('.tl');if(t&&!t.contains(e.relatedTarget)){t.style.transform='';t.style.transition='transform .6s'}});
const dl=$$('[data-d]'),pp=$$('[data-p]');
addEventListener('pointermove',e=>{if(RM)return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;dl.forEach(el=>{const d=+el.dataset.d;el.style.translate=`${x*d}px ${y*d}px`})});
/* lightbox */
const lb=$('#lb');document.addEventListener('click',e=>{const i=e.target.closest('img[data-zoom]');if(i){$('img',lb).src=i.src;lb.classList.add('on')}else if(lb.classList.contains('on'))lb.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
/* smoke trail on rocket */
const smk=$('#smk');for(let i=0;i<14;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r',7-i*.3);c.setAttribute('fill','#b9bdd6');c.setAttribute('opacity',(1-i/14)*.85);const a=document.createElementNS('http://www.w3.org/2000/svg','animateMotion');a.setAttribute('dur','12s');a.setAttribute('repeatCount','indefinite');a.setAttribute('begin',`-${(i*.11+.1).toFixed(2)}s`);const m=document.createElementNS('http://www.w3.org/2000/svg','mpath');m.setAttribute('href','#rp');a.append(m);c.append(a);smk.append(c)}
/* hero particles */
const cv=$('#cv'),cx=cv.getContext('2d');let PW,PH,pts=[];
const rs=()=>{PW=cv.width=cv.offsetWidth;PH=cv.height=cv.offsetHeight;pts=Array.from({length:Math.min(80,PW/18|0)},()=>({x:Math.random()*PW,y:Math.random()*PH,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))};rs();addEventListener('resize',rs);
let heroVis=true;new IntersectionObserver(e=>heroVis=e[0].isIntersecting).observe($('.hero'));
function loop(){requestAnimationFrame(loop);
mq.forEach(m=>{m.x+=m.dir*(.6+Math.abs(vel)*.35)*(vel<0?-1:1)*(m.dir<0?1:1);const w=m.d.scrollWidth/4;if(m.x<-w)m.x+=w;if(m.x>0)m.x-=w;m.d.style.transform=`translateX(${m.x}px)`});vel*=.92;
rx+=(mx-rx)*.15;ry+=(my-ry)*.15;c2.style.transform=`translate(${rx}px,${ry}px)`;
if(!heroVis||RM)return;cx.clearRect(0,0,PW,PH);const r=cv.getBoundingClientRect();
pts.forEach((a,i)=>{a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>PW)a.vx*=-1;if(a.y<0||a.y>PH)a.vy*=-1;const dx=a.x-(mx-r.left),dy=a.y-(my-r.top),d=Math.hypot(dx,dy);if(d<130){a.x+=dx/d*2;a.y+=dy/d*2}
cx.fillStyle='rgba(39,63,253,.55)';cx.beginPath();cx.arc(a.x,a.y,2,0,7);cx.fill();for(let j=i+1;j<pts.length;j++){const b=pts[j],q=Math.hypot(a.x-b.x,a.y-b.y);if(q<110){cx.strokeStyle=`rgba(39,63,253,${.22*(1-q/110)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}})}
loop();
/* parallax on scroll for data-p */
addEventListener('scroll',()=>pp.forEach(e=>{const r=e.getBoundingClientRect();e.style.translate=`0 ${(r.top-innerHeight/2)*+e.dataset.p}px`}),{passive:true});
/* form */
const g=i=>document.getElementById(i).value.trim();
$('#f').addEventListener('submit',e=>{e.preventDefault();const b=`Name: ${g('fn')}\nEmail: ${g('fe')}\nService: ${g('fs')}\nBudget: ${g('fb')}\n\n${g('fd')}`;location.href='mailto:isaiahochi70@gmail.com?subject='+encodeURIComponent('Project enquiry from '+(g('fn')||'your website'))+'&body='+encodeURIComponent(b)});

/* confetti */
function confetti(x,y){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:97';c.width=innerWidth;c.height=innerHeight;document.body.append(c);const k=c.getContext('2d'),cols=['#273FFD','#0a0a0a','#fff','#6d80ff','#ff9d3b'],P=Array.from({length:130},()=>({x,y,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:Math.random()*8+4,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*5|0]}));let f=0;(function t(){k.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;k.save();k.translate(p.x,p.y);k.rotate(p.r);k.fillStyle=p.c;k.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);k.restore()});if(++f<150)requestAnimationFrame(t);else c.remove()})()}
$('#lgo').addEventListener('click',e=>{e.preventDefault();confetti(e.clientX,e.clientY)});
$('#f').addEventListener('submit',()=>confetti(innerWidth/2,innerHeight*.7));
let ko=[],KC='ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';addEventListener('keydown',e=>{ko.push(e.key);ko=ko.slice(-10);if(ko.join('')===KC){confetti(innerWidth/2,innerHeight/2);document.documentElement.style.filter='hue-rotate(140deg)'}});
