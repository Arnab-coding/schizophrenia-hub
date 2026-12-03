import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BookOpen, Brain, HeartHandshake, Microscope, Stethoscope } from "lucide-react";

const pathways = [
  { n:"01", title:"Clinical atlas", desc:"A structured workspace for assessment, diagnostic reasoning, treatment principles and monitoring.", href:"/clinical", tag:"For clinicians & learners", icon:Stethoscope },
  { n:"02", title:"Patient & family", desc:"Clear, humane explanations of psychosis, treatment, recovery and how to find support.", href:"/patient-family", tag:"For people & supporters", icon:HeartHandshake },
  { n:"03", title:"Learning room", desc:"Test your understanding with short clinical questions, case prompts and revision notes.", href:"/learning", tag:"For ongoing learning", icon:BookOpen },
  { n:"04", title:"Guidelines & library", desc:"A curated starting point for trusted guidance, research and further reading.", href:"/library", tag:"Evidence & references", icon:Microscope }
];
export default function Home() {
 return <div>
  <section className="paper-grain relative overflow-hidden border-b border-line">
   <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.1fr_.9fr] md:px-10 md:pb-24 md:pt-24">
    <div className="relative z-10">
     <div className="eyebrow flex items-center gap-3 text-terracotta"><span className="h-px w-8 bg-terracotta"/> A resource for understanding psychosis</div>
     <h1 className="display-title mt-7 max-w-[760px] text-[clamp(3.6rem,8vw,7.5rem)] text-forest">A clearer view<br/><em className="font-normal text-terracotta">of schizophrenia.</em></h1>
     <p className="mt-8 max-w-[520px] text-base leading-8 text-muted md:text-lg">Clinical knowledge, practical tools and recovery-oriented education — brought together in one thoughtful place.</p>
     <div className="mt-9 flex flex-wrap gap-3"><Link href="/clinical" className="focus-ring inline-flex items-center gap-3 bg-forest px-6 py-4 text-xs font-bold uppercase tracking-wider text-paper transition hover:bg-sage">Explore the atlas <ArrowUpRight size={15}/></Link><Link href="/patient-family" className="focus-ring inline-flex items-center gap-3 border border-forest/25 px-6 py-4 text-xs font-bold uppercase tracking-wider text-forest hover:border-terracotta">For patients & families <ArrowUpRight size={15}/></Link></div>
     <div className="mt-14 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[.16em] text-muted"><span className="h-px w-10 bg-sand"/> Knowledge. Clinical practice. Recovery.</div>
    </div>
    <div className="relative flex min-h-[340px] items-center justify-center md:min-h-[510px]">
     <div className="absolute right-[8%] top-[4%] h-[78%] w-[75%] border border-sand"/>
     <div className="relative flex h-[330px] w-[min(100%,440px)] items-center justify-center overflow-hidden bg-forest md:h-[450px]">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(#E8C9A9 1px, transparent 1px)",backgroundSize:"17px 17px"}}/>
      <svg viewBox="0 0 420 420" className="relative h-[90%] w-[90%]" role="img" aria-label="Abstract line illustration representing the human mind">
       <g fill="none" stroke="#E8C9A9" strokeWidth="1.25" opacity=".9"><path d="M212 70c-43-33-104-5-99 49-41 14-44 74-11 97-18 46 10 91 54 91 17 41 65 46 84 9 40 14 77-17 67-55 42-30 27-89-8-105 11-47-34-90-78-70-2-9-5-13-9-16Z"/><path d="M210 72c-9 34 5 57 0 89s-21 43-10 75 5 51-2 80M112 119c34-2 54 18 67 42m-77 55c37-17 69-4 94 22m-39 69c10-29 26-46 52-54m82-175c-30 21-37 48-27 75m63 19c-29 9-47 28-51 57m50 62c-31-12-54-4-74 19"/></g>
       <g fill="#C77D59"><circle cx="212" cy="70" r="4"/><circle cx="102" cy="214" r="4"/><circle cx="286" cy="131" r="4"/><circle cx="240" cy="322" r="4"/></g>
       <circle cx="210" cy="210" r="155" fill="none" stroke="#71816A" strokeDasharray="2 8"/>
      </svg>
      <div className="absolute bottom-6 left-6 text-paper"><div className="eyebrow text-sand">The clinical atlas</div><div className="mt-2 font-serif text-2xl">Beyond the diagnosis.</div></div>
      <div className="absolute right-6 top-6 text-right text-[9px] uppercase tracking-[.2em] text-paper/60">Fig. 01<br/>Mind & meaning</div>
     </div>
     <div className="absolute -bottom-2 left-0 hidden bg-sand px-5 py-4 md:block"><div className="font-serif text-2xl text-forest">01—04</div><div className="eyebrow mt-1 text-forest/65">Learning pathways</div></div>
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
   <div className="flex flex-wrap items-end justify-between gap-6"><div><div className="eyebrow text-terracotta">Start where you are</div><h2 className="display-title mt-4 text-5xl text-forest md:text-6xl">Four ways in.</h2></div><p className="max-w-sm text-sm leading-7 text-muted">Different questions call for different kinds of knowledge. Choose the path that makes sense for you.</p></div>
   <div className="mt-12 grid border-l border-t border-line sm:grid-cols-2">{pathways.map(p=><Link key={p.n} href={p.href} className="group focus-ring border-b border-r border-line p-7 transition hover:bg-white/50 md:p-10"><div className="flex items-start justify-between"><span className="font-serif text-3xl text-sand">{p.n}</span><p.icon size={22} strokeWidth={1.3} className="text-sage"/></div><div className="eyebrow mt-9 text-terracotta">{p.tag}</div><h3 className="mt-3 font-serif text-3xl text-forest">{p.title}</h3><p className="mt-4 max-w-md text-sm leading-7 text-muted">{p.desc}</p><div className="mt-8 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-forest"><span>Explore section</span><ArrowUpRight size={17} className="transition group-hover:-translate-y-1 group-hover:translate-x-1"/></div></Link>)}</div>
  </section>
  <section className="bg-[#E8E4D9]"><div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 md:grid-cols-[1fr_auto] md:items-center md:px-10"><div><div className="eyebrow text-sage">A note on our approach</div><h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight text-forest md:text-4xl">A diagnosis is one part of a person’s story. It is never the whole story.</h2></div><Link href="/patient-family" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-forest">Read about recovery <ArrowDownRight size={17}/></Link></div></section>
 </div>;
}
