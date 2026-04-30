import React from 'react';
import { Target, Image, Magnet, LayoutTemplate, MousePointerClick } from 'lucide-react';
import { SectionHeader, Card, Badge } from './ui';

export const data1 = [
  {
    id: 'traffic',
    title: '1. Traffic Strategy',
    icon: Target,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Traffic Strategy" icon={Target} description="Paid and organic top-of-funnel acquisition channels." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Facebook / Instagram Ads">
            <div className="space-y-3 mt-4">
              <div><span className="text-zinc-500 font-medium">Angle:</span> <span className="text-zinc-200">The 15-Minute Living Room Transformation</span></div>
              <div><span className="text-zinc-500 font-medium">Hook:</span> <span className="text-zinc-200">"Still driving 20 mins to the gym just to run on a treadmill?"</span></div>
              <div><span className="text-zinc-500 font-medium">Format:</span> <span className="text-zinc-200">UGC-style hyperlapse of home workout + screen overlay of calories burned.</span></div>
              <div><span className="text-zinc-500 font-medium">CTA:</span> <span className="text-emerald-400 font-medium">Get the Free 7-Day Plan</span></div>
            </div>
          </Card>
          <Card title="TikTok Ads">
            <div className="space-y-3 mt-4">
              <div><span className="text-zinc-500 font-medium">Angle:</span> <span className="text-zinc-200">Gamified Fitness / Lazy Habit Hacks</span></div>
              <div><span className="text-zinc-500 font-medium">Hook:</span> <span className="text-zinc-200">"Do this instead of scrolling in bed." (Visually drops instantly into a push-up)</span></div>
              <div><span className="text-zinc-500 font-medium">Format:</span> <span className="text-zinc-200">15-second fast-paced routine demo with high-energy trending audio.</span></div>
              <div><span className="text-zinc-500 font-medium">CTA:</span> <span className="text-emerald-400 font-medium">Link in Bio for Starter Pack</span></div>
            </div>
          </Card>
          <Card title="YouTube Shorts">
            <div className="space-y-3 mt-4">
              <div><span className="text-zinc-500 font-medium">Angle:</span> <span className="text-zinc-200">Educational / Form Focus</span></div>
              <div><span className="text-zinc-500 font-medium">Hook:</span> <span className="text-zinc-200">"Stop doing crunches. Do this core-stabilizer instead."</span></div>
              <div><span className="text-zinc-500 font-medium">Format:</span> <span className="text-zinc-200">Voiceover explanation over clear, slow-motion visual demonstration.</span></div>
              <div><span className="text-zinc-500 font-medium">CTA:</span> <span className="text-emerald-400 font-medium">Download the free printable chart</span></div>
            </div>
          </Card>
          <Card title="SEO / Content">
            <div className="space-y-3 mt-4">
              <div><span className="text-zinc-500 font-medium">Angle:</span> <span className="text-zinc-200">OMAD + Bodyweight Protocol for Busy Pros</span></div>
              <div><span className="text-zinc-500 font-medium">Focus:</span> <span className="text-zinc-200">Long-tail targeting: "Best bodyweight home workouts for fat loss".</span></div>
              <div><span className="text-zinc-500 font-medium">Format:</span> <span className="text-zinc-200">High-value, skimmable listicle / infographic optimized for Pinterest & Web.</span></div>
              <div><span className="text-zinc-500 font-medium">CTA:</span> <span className="text-emerald-400 font-medium">In-text capture for Fat Loss Starter Pack</span></div>
            </div>
          </Card>
        </div>
      </div>
    )
  },
  {
    id: 'ads',
    title: '2. Ad Creative System',
    icon: Image,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Ad Creative System" icon={Image} description="10 high-converting scroll-stopping ad concepts." />
        <div className="grid grid-cols-1 gap-4">
          {[
            { tag: 'Big Promise', hook: 'Drop 10lbs in your living room.', vis: 'Split screen: gym bag packing vs doing pushups at home.', cta: 'Start 7-Day Plan' },
            { tag: 'Lazy/Minimalist', hook: 'The 15-minute lazy workout for dads.', vis: 'Man in dress shirt taking off tie, transitioning to workout gear.', cta: 'Get Routine' },
            { tag: 'Method', hook: 'Why OMAD + Bodyweight is the ultimate cheat code.', vis: 'Fasting timer hitting 16h -> sweat-drenched post-workout selfie.', cta: 'Learn Method' },
            { tag: 'Anti-enemy', hook: 'Gym memberships are a scam.', vis: 'Scrolling endless gym fees, comparing to free living room space.', cta: 'Cancel Gym. Start Here' },
            { tag: 'Social Proof', hook: 'Watch Sarah lose 3 inches off her waist.', vis: 'Real progress photos + quick home workout footage.', cta: 'See Sarah\'s Routine' },
            { tag: 'No Jump', hook: 'Bad knees? Melt fat without jumping.', vis: 'Side-by-side: bad burpees vs smooth low-impact moves.', cta: 'Get Low-Impact Plan' },
            { tag: '1-Workout Rule', hook: 'Consistency beats intensity. Just 1 workout a day.', vis: 'Calendar rapidly filling up with green checkmarks.', cta: 'Start Streak' },
            { tag: 'Gamification', hook: 'Level up your physical avatar.', vis: 'Real-life workout with an RPG-style \"Level Up\" UI overlay.', cta: 'Play Game' },
            { tag: 'Agitation', hook: 'Sitting 8 hours a day is ruining your posture.', vis: 'Slouched over laptop -> standing tall, fixing posture with 1 move.', cta: 'Fix Posture' },
            { tag: 'Printable', hook: 'Stop guessing. Follow the sheet.', vis: 'Scrolling nicely designed PDF, then pasting it on a wall.', cta: 'Download Free PDF' }
          ].map((ad, i) => (
             <Card key={i} className="flex flex-col md:flex-row md:items-center gap-4">
               <div className="shrink-0 w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center font-display font-bold text-emerald-400 text-lg border border-zinc-700">
                 {i + 1}
               </div>
               <div className="flex-1">
                 <div className="flex items-center gap-3 mb-1">
                   <Badge variant="brand">{ad.tag}</Badge>
                   <h4 className="font-bold text-white text-lg leading-tight">{ad.hook}</h4>
                 </div>
                 <p className="text-zinc-400 text-sm mt-2"><span className="text-zinc-500 font-medium">Visual:</span> {ad.vis}</p>
                 <p className="text-sm mt-1"><span className="text-zinc-500 font-medium">Headline / CTA:</span> <span className="text-emerald-400">{ad.cta}</span></p>
               </div>
             </Card>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'lead-magnets',
    title: '3. Lead Magnets',
    icon: Magnet,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Lead Magnets" icon={Magnet} description="Irresistible high-value freebies to build your email list." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card title='The "Gravity Zero" 7-Day Protocol'>
            <div className="space-y-4 mt-4 text-sm">
              <p className="text-zinc-300"><strong className="text-zinc-100 block mb-1">Promise:</strong> Kickstart fat loss and build a bulletproof habit in 7 days without a single dumbbell.</p>
              <p className="text-zinc-300"><strong className="text-zinc-100 block mb-1">Format:</strong> Daily email series + Downloadable PDF Matrix.</p>
              <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700 mt-2">
                <span className="text-zinc-400 text-xs uppercase font-bold tracking-wider mb-1 block">Conversion Hook</span>
                <span className="text-emerald-400 font-medium">"Can you survive Level 1?"</span>
              </div>
            </div>
          </Card>
          <Card title='OMAD + Bodyweight Accelerator'>
            <div className="space-y-4 mt-4 text-sm">
              <p className="text-zinc-300"><strong className="text-zinc-100 block mb-1">Promise:</strong> The exact feeding window & workout timing to maximize fat burn without muscle loss.</p>
              <p className="text-zinc-300"><strong className="text-zinc-100 block mb-1">Format:</strong> 5-page Notion Guide / PDF Cheatsheet.</p>
              <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700 mt-2">
                <span className="text-zinc-400 text-xs uppercase font-bold tracking-wider mb-1 block">Conversion Hook</span>
                <span className="text-emerald-400 font-medium">"Stop breaking your fast the wrong way."</span>
              </div>
            </div>
          </Card>
          <Card title='The "Living Room Spartan" Chart'>
            <div className="space-y-4 mt-4 text-sm">
              <p className="text-zinc-300"><strong className="text-zinc-100 block mb-1">Promise:</strong> 30 days of home workouts mapped out on one printable page.</p>
              <p className="text-zinc-300"><strong className="text-zinc-100 block mb-1">Format:</strong> High-res printable PDF poster.</p>
              <div className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700 mt-2">
                <span className="text-zinc-400 text-xs uppercase font-bold tracking-wider mb-1 block">Conversion Hook</span>
                <span className="text-emerald-400 font-medium">"Print it. Stick it on your fridge. Check the box."</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  },
  {
    id: 'landing-page',
    title: '4. Landing Page',
    icon: LayoutTemplate,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Landing Page Structure" icon={LayoutTemplate} description="High-converting wireframe and copy structure." />
        <Card>
          <div className="space-y-8">
            <div className="relative pl-6 border-l-2 border-emerald-500/50 pb-6">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full border-4 border-zinc-900 bg-emerald-500" />
              <Badge variant="brand">1. Hero Section</Badge>
              <h4 className="text-2xl font-display font-bold text-white mt-3 italic tracking-tight">"Melt Fat & Build Functional Strength in 15 Min/Day, Without Leaving Your Living Room."</h4>
              <p className="text-zinc-400 mt-2"><b>Subtext:</b> Join 45,000+ busy professionals mastering their bodies with zero equipment. The simple, science-backed habit system.</p>
              <button className="mt-4 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-lg shadow-lg shadow-emerald-500/20 transition-all">Start Your Free 7-Day Challenge</button>
            </div>
            
            <div className="relative pl-6 border-l-2 border-zinc-800 pb-6">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full border-4 border-zinc-900 bg-zinc-700" />
              <Badge>2. Problem Agitation</Badge>
              <p className="text-zinc-300 mt-3 relative">
                <span className="text-2xl absolute -left-4 top-0 text-zinc-700">"</span>
                The fitness industry is a scam. $150/mo memberships, 2-hour commutes, and confusing routines designed to keep you dependent. No wonder you drop out by February.
              </p>
            </div>

            <div className="relative pl-6 border-l-2 border-zinc-800 pb-6">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full border-4 border-zinc-900 bg-zinc-700" />
              <Badge>3. The Solution (How it Works)</Badge>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                 <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                    <span className="text-emerald-400 font-bold block mb-2">Step 1</span>
                    <p className="text-sm text-zinc-300">Pick your intense 15-minute home circuit.</p>
                 </div>
                 <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                    <span className="text-emerald-400 font-bold block mb-2">Step 2</span>
                    <p className="text-sm text-zinc-300">Blast it out anywhere. No gear required.</p>
                 </div>
                 <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800">
                    <span className="text-emerald-400 font-bold block mb-2">Step 3</span>
                    <p className="text-sm text-zinc-300">Track your streak. Build an unbreakable habit.</p>
                 </div>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-zinc-800">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full border-4 border-zinc-900 bg-zinc-700" />
              <Badge>4. Social Proof & Final CTA</Badge>
              <div className="mt-4 p-4 border border-zinc-800 bg-zinc-800/20 rounded-xl italic text-sm text-zinc-300 mb-6">
                "I lost 12lbs in 6 weeks and never touched a weight. The daily streak kept me coming back." — Marcus T.
              </div>
              <div className="flex gap-2 max-w-sm">
                 <input type="email" placeholder="Enter your best email..." className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500" />
                 <button className="px-6 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-lg transition-all">Send Routine</button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    )
  },
  {
    id: 'capture-ty',
    title: '5. Email Capture & TY',
    icon: MousePointerClick,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Thank You Page Flow" icon={MousePointerClick} description="Turning cold leads into active users instantly." />
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title="Immediate Activation" className="border-emerald-500/20 bg-emerald-500/5">
               <h4 className="text-lg font-bold text-white mb-2 underline decoration-emerald-500/50 underline-offset-4">Do NOT let them leave yet.</h4>
               <p className="text-zinc-300 mt-2 text-sm leading-relaxed">
                 "You’re in! But wait... don't close this page. Your first 5-minute diagnostic workout starts RIGHT NOW. Click below to take your Day 1 benchmark test."
               </p>
               <button className="mt-4 w-full py-3 bg-white text-black font-bold rounded-xl flex justify-center items-center gap-2 hover:bg-zinc-200 transition-colors">
                  <Target className="w-4 h-4" /> Start Day 1 Diagnostic
               </button>
            </Card>
            <Card title="The One Time Offer (OTO)">
               <h4 className="text-lg font-bold text-white mb-2">The Upsell Soft Intro</h4>
               <p className="text-zinc-300 mt-2 text-sm leading-relaxed">
                 Introduce premium immediately while buying temperature is hot. Offer a one-time discount on the core program.
               </p>
               <div className="mt-4 p-4 rounded-xl border border-amber-500/30 bg-amber-500/5">
                 <div className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-1">Valid for 15 minutes</div>
                 <p className="text-zinc-200 text-sm font-medium">Get the 90-Day Master Program for $19 (Normally $99).</p>
               </div>
            </Card>
         </div>
      </div>
    )
  }
];
