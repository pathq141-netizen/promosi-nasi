import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, Volume2, VolumeX, ShoppingBag, Flame, Plus, Minus, Check, Menu as MenuIcon, X, Star, Sparkles } from 'lucide-react'
import Scene from './Scene'

type Product={name:string;desc:string;price:number;img:string;tag:string}
const products:Product[]=[
 {name:'Nasgor Kampung',desc:'Wangi bawang, kecap manis, dan smoky wok.',price:24000,img:'/assets/nasgor-ayam-original.png',tag:'BEST SELLER'},
 {name:'Nasgor Telur Lava',desc:'Telur ceplok creamy dengan cabai segar.',price:28000,img:'/assets/nasgor-telur-original.png',tag:'SIGNATURE'},
 {name:'Nasgor Ayam Bara',desc:'Ayam berbumbu dengan rasa panggang.',price:32000,img:'/assets/nasgor-platter-original.png',tag:'FAVORIT'},
 {name:'Nasgor Spesial',desc:'Racikan gurih dengan topping melimpah.',price:35000,img:'/assets/nasgor-telur-original.png',tag:'RICH & BOLD'},
 {name:'Nasgor Wok Smoky',desc:'Aroma wok hei dengan sentuhan pedas.',price:29000,img:'/assets/nasgor-ayam-original.png',tag:'WOK HEI'},
 {name:'Nasgor Komplit',desc:'Paket lengkap untuk rasa yang maksimal.',price:39000,img:'/assets/nasgor-platter-original.png',tag:'ULTIMATE'}
]
const toppings=[{name:'Telur',price:5000,emoji:'🍳'},{name:'Sosis',price:6000,emoji:'🌭'},{name:'Ayam',price:9000,emoji:'🍗'},{name:'Kerupuk',price:3000,emoji:'🍘'},{name:'Cabai',price:2000,emoji:'🌶️'}]
const money=(n:number)=>'Rp'+n.toLocaleString('id-ID')
function useBell(muted:boolean){
 const ctx=useRef<AudioContext|null>(null)
 return ()=>{if(muted)return; try{const Ctx=window.AudioContext||(window as any).webkitAudioContext; if(!Ctx)return;ctx.current??=new Ctx();const c=ctx.current;c.resume();[0,1].forEach((i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=i?1760:1320;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.12,c.currentTime+.008);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.42);o.connect(g);g.connect(c.destination);o.start(c.currentTime+i*.035);o.stop(c.currentTime+.45)})}catch{}}
}
function ProductCard({p,onAdd,play}:{p:Product;onAdd:()=>void;play:()=>void}){
 const [tilt,setTilt]=useState({x:0,y:0})
 return <article className="product-card" onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();setTilt({x:((e.clientY-r.top)/r.height-.5)*-12,y:((e.clientX-r.left)/r.width-.5)*14})}} onMouseLeave={()=>setTilt({x:0,y:0})}>
  <div className="product-image-wrap" style={{transform:`perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`}}>
   <span className="product-tag">{p.tag}</span><img src={p.img} alt={p.name} loading="lazy"/>
   <span className="image-glow"/>
  </div>
  <div className="product-info"><div><h3>{p.name}</h3><p>{p.desc}</p></div><strong>{money(p.price)}</strong></div>
  <button className="add-button" onClick={()=>{play();onAdd()}}><Plus size={17}/> Tambah ke keranjang</button>
 </article>
}
export default function App(){
 const [muted,setMuted]=useState(false),[cart,setCart]=useState(0),[spice,setSpice]=useState(3),[selected,setSelected]=useState<string[]>(['Telur']),[mobileNav,setMobileNav]=useState(false),[toast,setToast]=useState('')
 const play=useBell(muted)
 const toppingTotal=useMemo(()=>toppings.filter(t=>selected.includes(t.name)).reduce((s,t)=>s+t.price,0),[selected])
 const showToast=(s:string)=>{setToast(s);window.setTimeout(()=>setToast(''),2200)}
 const add=()=>{setCart(v=>v+1);showToast('Masuk keranjang — siap bikin lapar!')}
 const toggle=(n:string)=>setSelected(v=>v.includes(n)?v.filter(x=>x!==n):[...v,n])
 useEffect(()=>{const els=document.querySelectorAll('.reveal');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>io.observe(e));return()=>io.disconnect()},[])
 return <main>
  <Scene/>
  <div className="grain"/>
  <header className="navbar">
   <a className="brand" href="#home"><span className="brand-mark">N<span>.</span></span><span>NASGORÉ<small>BEYOND ORDINARY</small></span></a>
   <nav className={mobileNav?'nav-links open':'nav-links'}><a href="#menu" onClick={()=>setMobileNav(false)}>Menu</a><a href="#custom" onClick={()=>setMobileNav(false)}>Racik sendiri</a><a href="#story" onClick={()=>setMobileNav(false)}>Cerita kami</a></nav>
   <div className="nav-actions"><button className="icon-btn" aria-label={muted?'Aktifkan suara':'Matikan suara'} onClick={()=>setMuted(v=>!v)}>{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button><button className="cart-btn" onClick={()=>{play();showToast(`${cart} item di keranjang`)}}><ShoppingBag size={16}/><span>Keranjang</span><b>{cart}</b></button><button className="mobile-toggle" onClick={()=>setMobileNav(v=>!v)} aria-label="Buka menu">{mobileNav?<X/>:<MenuIcon/>}</button></div>
  </header>
  <section className="hero" id="home">
   <div className="hero-copy">
    <div className="eyebrow"><span className="eyebrow-line"/> INDONESIAN WOK CULTURE <span className="eyebrow-dot">✦</span></div>
    <h1>RASA YANG<br/><em>BERANI.</em><br/>LEVEL <span>BERIKUTNYA.</span></h1>
    <p className="hero-desc">Nasi goreng dengan karakter. Dibuat dari racikan rempah pilihan, api wok yang panas, dan rasa yang tinggal lebih lama.</p>
    <div className="hero-ctas"><a className="primary-btn" href="#menu" onClick={play}>JELAJAHI MENU <ArrowRight size={17}/></a><a className="text-link" href="#story">Kenali NASGORÉ <ArrowDown size={15}/></a></div>
    <div className="hero-meta"><div className="avatars"><span>🍳</span><span>🌶️</span><span>🍗</span></div><div><strong>RACIKAN AUTENTIK</strong><small>Street food soul. Premium craft.</small></div></div>
   </div>
   <div className="hero-visual">
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-stamp"><span>WOK</span><b>✳</b><span>HEI</span></div>
    <div className="hero-dish"><img src="/assets/nasgor-telur-original.png" alt="Nasi goreng telur spesial NASGORÉ"/></div>
    <div className="floating-chip chip-top"><span>✦</span> FRESHLY WOKED</div><div className="floating-chip chip-bottom"><Flame size={15}/> BOLD FLAVOUR</div>
    <div className="hero-index">01 <i/> 06</div>
   </div>
   <div className="scroll-cue">SCROLL TO DISCOVER <span/></div>
  </section>
  <div className="marquee"><div className="marquee-track">{Array.from({length:4},(_,i)=><span key={i}>PEDAS <b>✳</b> GURIH <b>✳</b> PREMIUM <b>✳</b> WOK HEI <b>✳</b>&nbsp;</span>)}</div></div>
  <section className="menu-section section-pad" id="menu">
   <div className="section-heading reveal"><div><div className="eyebrow">THE SIGNATURE LINEUP</div><h2>Temukan <em>favoritmu.</em></h2></div><p>Setiap piring punya cerita. Pilih racikan yang paling cocok dengan mood-mu hari ini.</p></div>
   <div className="product-grid">{products.map((p,i)=><ProductCard key={p.name} p={p} play={play} onAdd={add}/>)}</div>
  </section>
  <section className="custom-section section-pad" id="custom">
   <div className="custom-copy reveal"><div className="eyebrow">MAKE IT YOURS</div><h2>Racik sesuai<br/><em>seleramu.</em></h2><p>Tambah elemen favoritmu. Dari gurih yang comforting sampai pedas yang menantang.</p>
    <div className="spice-control"><div className="spice-label"><span>LEVEL PEDAS</span><strong>{['Kalem','Hangat','Nendang','Membara','Naga mode'][spice-1]}</strong></div><input aria-label="Level pedas" type="range" min="1" max="5" value={spice} onChange={e=>setSpice(Number(e.target.value))} style={{'--range':`${(spice-1)*25}%`} as any}/><div className="range-labels"><span>🌶️ Santai</span><span>🔥 Ekstrem</span></div><div className="flame-row">{Array.from({length:5},(_,i)=><Flame key={i} size={20} className={i<spice?'lit':''}/>)}</div></div>
   </div>
   <div className="custom-builder reveal"><div className="builder-top"><span>TOPPING STATION</span><span className="live-dot">● LIVE CUSTOMIZER</span></div><div className="builder-plate"><div className="plate-ring"/><img src="/assets/nasgor-telur-original.png" alt="Preview nasi goreng" /><div className="ingredient-float">✦</div></div>
    <div className="topping-list">{toppings.map(t=><button key={t.name} className={selected.includes(t.name)?'topping selected':'topping'} onClick={()=>{play();toggle(t.name)}}><span className="topping-emoji">{t.emoji}</span><span>{t.name}<small>+{money(t.price)}</small></span><i>{selected.includes(t.name)?<Check size={15}/>:<Plus size={15}/>}</i></button>)}</div>
    <div className="builder-total"><div><small>ESTIMASI ADD-ON</small><strong>{money(toppingTotal)}</strong></div><button className="primary-btn" onClick={()=>{play();add()}}>PESAN RACIKANKU <ArrowRight size={16}/></button></div>
   </div>
  </section>
  <section className="story-section section-pad" id="story">
   <div className="story-title reveal"><div className="eyebrow">OUR WAY OF COOKING</div><h2>Dari wok panas,<br/><em>lahir rasa hebat.</em></h2><p>Kesederhanaan bahan, ketepatan api, dan perhatian pada setiap detail.</p></div>
   <div className="timeline">{[{n:'01',t:'PILIH BAHAN',d:'Bahan segar dan rempah yang diracik setiap hari.'},{n:'02',t:'API DINYALAKAN',d:'Wok panas menciptakan aroma smoky yang khas.'},{n:'03',t:'RACIKAN BERTEMU',d:'Bumbu, nasi, dan topping menyatu dalam ritme.'},{n:'04',t:'SIAP DINIKMATI',d:'Disajikan hangat, langsung menuju meja kamu.'}].map((s,i)=><div className="timeline-item reveal" key={s.n}><span className="timeline-no">{s.n}</span><div className="timeline-icon">{['✳','♨','✦','♥'][i]}</div><div><h3>{s.t}</h3><p>{s.d}</p></div></div>)}</div>
  </section>
  <section className="quote-section section-pad"><div className="quote-card reveal"><div className="quote-stars">★★★★★</div><blockquote>“Satu suapan, langsung ngerti kenapa ini bukan nasi goreng biasa.”</blockquote><div className="quote-author"><span className="author-avatar">A</span><div><strong>ANANTA R.</strong><small>NASGORÉ FOOD ENTHUSIAST</small></div></div><Sparkles className="quote-spark" size={28}/></div></section>
  <section className="final-cta section-pad"><div className="cta-orb"/><div className="eyebrow">YOUR NEXT CRAVING STARTS HERE</div><h2>Waktunya naik<br/><em>level rasa.</em></h2><a href="#menu" className="primary-btn" onClick={play}>PESAN SEKARANG <ArrowRight size={17}/></a></section>
  <footer><a className="brand" href="#home"><span className="brand-mark">N<span>.</span></span><span>NASGORÉ<small>BEYOND ORDINARY</small></span></a><span>© 2026 NASGORÉ. MADE WITH FIRE & FEELING.</span><a href="#home">KEMBALI KE ATAS ↑</a></footer>
  {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
 </main>
}
