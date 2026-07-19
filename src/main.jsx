const {useEffect,useState}=React;
const {motion,useScroll,useTransform}=Motion;
const ArrowUpRight=()=> <span aria-hidden="true">鈫?/span>;
const Menu=()=> <span aria-hidden="true">鈽?/span>;
const X=()=> <span aria-hidden="true">脳</span>;

const A='/public/assets/';
const expertise=[['Brand Identity','Creating distinctive visual identities that define and elevate brands.','1b1df68baaacee79.avif'],['Digital Design','Designing modern interfaces and seamless user experiences.','87ab0ee722244b92.avif'],['Web Development','Building fast, scalable, and high-performance digital products.','15ab9af272519c4c.avif'],['Creative Direction','Leading visual concepts and crafting compelling brand narratives.','2228c47158861ba7.avif']];
const projects=[['Prismico','Brand Identity, Digital Design','01712b878a8494d8.avif'],['Lumina','UI/UX Design, Web Experience','378907cca99b41b9.avif'],['Velar','Creative Direction, Visual Identity','17145f24909529cc.avif'],['Neura','Product Design, Development','865b9ac2f1f39022.avif'],['Axion','Digital Strategy, Web Design','2228c47158861ba7.avif']];
const reveal={initial:{opacity:0,y:55},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.15},transition:{duration:.8,ease:[.2,.7,.2,1]}};

function App(){
 const [open,setOpen]=useState(false); const {scrollYProgress}=useScroll(); const heroY=useTransform(scrollYProgress,[0,.16],[0,180]);
 useEffect(()=>{const f=()=>document.body.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
 return <main>
  <header><a className="logo" href="#">Portrixe<sup>®</sup></a><nav>{['About','Expertise','Blogs','Contact'].map(x=><a href={'#'+x.toLowerCase()}>{x}</a>)}</nav><a className="start" href="#contact">Start a Project</a><button className="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header>
  <div className={'drawer '+(open?'open':'')}>{['About','Expertise','Blogs','Contact'].map(x=><a onClick={()=>setOpen(false)} href={'#'+x.toLowerCase()}>{x}</a>)}</div>
  <section className="hero"><motion.img style={{y:heroY}} src={A+'0cc6411c9566bf5c.avif'}/><div className="shade"/><p className="hero-tag">Design that drives impact.</p><div className="services"><span>Brand Identity</span><span>UI/UX Design</span><span>Web Development</span></div><motion.h1 initial={{y:130}} animate={{y:0}} transition={{duration:1,ease:[.2,.8,.2,1]}}>Portrixe<sup>®</sup></motion.h1></section>
  <section id="about" className="intro"><motion.h2 {...reveal}>We craft bold digital experiences that engage audiences, elevate brands, and deliver real impact.</motion.h2><div className="about-grid"><h3>About</h3><motion.img {...reveal} src={A+'15ab9af272519c4c.avif'}/><div><p>We create meaningful digital experiences by combining strategy, design, and technology to help brands grow and stand out.</p><div className="stats"><span><b>15 +</b>Years Experience</span><span><b>10K+</b>Clients Worldwide</span></div></div></div></section>
  <section id="expertise" className="dark"><h2>Expertise</h2><div className="cards">{expertise.map((e,i)=><motion.article {...reveal} transition={{...reveal.transition,delay:i*.07}}><div className="card-img"><img src={A+e[2]}/><span>0{i+1}</span></div><h3>{e[0]}</h3><p>{e[1]}</p></motion.article>)}</div></section>
  <section className="quote"><motion.div {...reveal}><p>“The team delivered beyond expectations. From concept to execution, every detail was handled with precision and creativity. Truly a world-class experience.”</p><h4>Sarah Williams</h4><small>Brand Manager, Lumina</small></motion.div><img src={A+'865b9ac2f1f39022.avif'}/></section>
  <section className="projects"><h2>Selected Projects</h2><div className="project-grid">{projects.map((p,i)=><motion.a {...reveal} className={i===0?'wide':''}><div><img src={A+p[2]}/><ArrowUpRight/></div><h3>{p[0]}</h3><p>{p[1]}</p></motion.a>)}</div></section>
  <section className="awards"><h2>All Awards</h2>{[['Aether Studio','Branding & Web Design','2025'],['Nova Collective','UI/UX Design','2025'],['Orion Identity','Digital Product Design','2024'],['Future Archive','Creative Direction','2024'],['Parallel Forms','Art Direction','2023']].map((a,i)=><div className="award"><b>0{i+1}</b><h3>{a[0]}</h3><p>{a[1]}</p><b>{a[2]}</b></div>)}</section>
  <section id="blogs" className="insights"><h2>Latest Insights</h2><div className="blog-grid">{projects.slice(0,3).map((p,i)=><a><img src={A+p[2]}/><small>March {23+i}, 2026</small><h3>{['Design Trends in Motion','Exploring Modern Visual Identity','The Future of Digital Aesthetics'][i]}</h3></a>)}</div></section>
  <section id="contact" className="contact"><div className="marquee"><span>Get in touch. Get in touch. Get in touch. </span><span>Get in touch. Get in touch. Get in touch. </span></div><a href="mailto:hello@portrixe.com">Contact Us <ArrowUpRight/></a></section>
  <footer><a className="logo">Portrixe<sup>®</sup></a><div>{['Home','About','Projects','Blogs','Contact'].map(x=><a>{x}</a>)}</div><p>Portrixe® — Creative Studio<br/>© 2026 Portrixe. All rights reserved.</p></footer>
 </main>
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

