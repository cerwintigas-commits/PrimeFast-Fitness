import React from 'react';
import { Mail, PlayCircle, Flame, DollarSign, Repeat, BarChart3, Target } from 'lucide-react';
import { SectionHeader, Card, Badge } from './ui';

export const data2 = [
  {
    id: 'email-sequence',
    title: '6. Email Sequence',
    icon: Mail,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="7-Day Email Sequence" icon={Mail} description="Conversion & Retention Autoresponder Flow." />
        <Card className="p-0 overflow-hidden">
          <div className="divide-y divide-zinc-800">
            {[
              { day: 'Day 1', sub: 'Welcome to Zero Excuses.', core: 'Quick win: Drop and give me 10 pushups/squats right now. Reply "Done".', cta: 'Access App/Dashboard' },
              { day: 'Day 2', sub: 'The 1% Rule.', core: 'Habit framing. Focus on just showing up today, not intensity.', cta: 'Do Day 2 Workout' },
              { day: 'Day 3', sub: 'Why cardio is killing your fat loss.', core: 'Education. Selling bodyweight resistance circuits over steady-state running.', cta: 'Learn the Science' },
              { day: 'Day 4', sub: 'Meet Mark. He lost 30lbs on his balcony.', core: 'Social Proof. Case study formatting breaking down exact routine.', cta: 'See the Routine' },
              { day: 'Day 5', sub: 'I don\'t have time.', core: 'Objection handling. Math breakdown of 24h vs 15 min.', cta: 'Start 15-Min Timer' },
              { day: 'Day 6', sub: 'The Next Level.', core: 'Premium introduction: Intro to the 90-Day Masterclass System.', cta: 'Preview Masterclass' },
              { day: 'Day 7', sub: '[Last Chance] 80% off the Masterclass.', core: 'Urgency. The onboarding offer expires tonight.', cta: 'Claim 80% Off' },
            ].map((email, i) => (
              <div key={i} className="p-4 sm:p-6 hover:bg-zinc-800/30 transition-colors flex flex-col md:flex-row gap-4 md:items-center">
                <div className="w-16 shrink-0">
                  <Badge variant="brand">{email.day}</Badge>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold mb-1">Subject: {email.sub}</h4>
                  <p className="text-zinc-400 text-sm">{email.core}</p>
                </div>
                <div className="text-sm font-medium text-emerald-400 shrink-0">
                  [CTA] {email.cta}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  },
  {
    id: 'product-activation',
    title: '7. Product Activation',
    icon: PlayCircle,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Product Activation" icon={PlayCircle} description="Getting the user to experience value within 5 minutes." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Frictionless Onboarding" className="border-t-4 border-t-emerald-500">
            <p className="text-zinc-300 text-sm leading-relaxed mt-2">
              No long quizzes or heavy configuration walls. Ask a maximum of 2 questions ("Fitness Level" & "Goal"). Then present a massive "Just Press Start" button.
            </p>
          </Card>
          <Card title="The 5-Min Win" className="border-t-4 border-t-emerald-500">
            <p className="text-zinc-300 text-sm leading-relaxed mt-2">
              A simple AMRAP (As Many Reps As Possible) diagnostic core workout triggered immediately after signup. Creates instant sweat, investment, and a baseline metric.
            </p>
          </Card>
          <Card title="Streak & Gamification UI" className="border-t-4 border-t-emerald-500">
            <p className="text-zinc-300 text-sm leading-relaxed mt-2">
              Massive visual feedback post-workout. Confetti. "Day 1 Complete". Unlock the "Initiate" badge instantly. Hook them into coming back for Day 2.
            </p>
          </Card>
        </div>
      </div>
    )
  },
  {
    id: 'retention',
    title: '8. Retention System',
    icon: Flame,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Retention System" icon={Flame} description="The mechanics to make users return daily." />
        <Card>
          <div className="divide-y divide-zinc-800">
             <div className="py-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="p-3 bg-zinc-800 rounded-lg"><Flame className="w-6 h-6 text-orange-500" /></div>
                <div>
                   <h4 className="text-white font-bold">Daily push/email notifications</h4>
                   <p className="text-zinc-400 text-sm">"Your workout is ready. 15 minutes. Go." Keep it simple and actionable.</p>
                </div>
             </div>
             <div className="py-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="p-3 bg-zinc-800 rounded-lg"><Repeat className="w-6 h-6 text-blue-500" /></div>
                <div>
                   <h4 className="text-white font-bold">"Streak Savers"</h4>
                   <p className="text-zinc-400 text-sm">Missed a day? Provide a 3-minute "emergency" stretching routine to save the streak. Prevents churn from broken streaks.</p>
                </div>
             </div>
             <div className="py-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="p-3 bg-zinc-800 rounded-lg"><Target className="w-6 h-6 text-rose-500" /></div>
                <div>
                   <h4 className="text-white font-bold">Weekly Boss Battles</h4>
                   <p className="text-zinc-400 text-sm">Day 7 is always a "Boss Battle" challenge to test metrics. Unlocks the next tier or "Belt Color".</p>
                </div>
             </div>
          </div>
        </Card>
      </div>
    )
  },
  {
    id: 'monetization',
    title: '9. Monetization Flow',
    icon: DollarSign,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Monetization Strategy" icon={DollarSign} description="Frictionless free-to-premium upgrade path." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card title="Trigger Points" className="bg-gradient-to-br from-zinc-900 to-zinc-900/50">
            <ul className="space-y-3 mt-4">
              <li className="flex items-start gap-2 text-sm text-zinc-300">
                <span className="text-emerald-400 mt-0.5">•</span> <strong>Trigger 1 (TY Page):</strong> One Time Offer upon signup (high intent).
              </li>
              <li className="flex items-start gap-2 text-sm text-zinc-300">
                <span className="text-emerald-400 mt-0.5">•</span> <strong>Trigger 2 (Post-Reward):</strong> Upsell after passing the Day 7 "Boss Battle" ("You're ready for the Pro track").
              </li>
              <li className="flex items-start gap-2 text-sm text-zinc-300">
                <span className="text-emerald-400 mt-0.5">•</span> <strong>Trigger 3 (Paywall Feature):</strong> Trying to access customized routines or locked nutrition plans.
              </li>
            </ul>
          </Card>
          <Card title="Pricing Psychology" className="bg-gradient-to-br from-zinc-900 to-zinc-900/50">
            <ul className="space-y-3 mt-4">
               <li className="flex items-start gap-2 text-sm text-zinc-300">
                 <span className="text-emerald-400 mt-0.5">•</span> <strong>Lifetime Access Offer:</strong> $49-$69 upfront lifetime offers consistently outperform subscriptions for initial front-end conversions.
               </li>
               <li className="flex items-start gap-2 text-sm text-zinc-300">
                 <span className="text-emerald-400 mt-0.5">•</span> <strong>Subscription Fallback:</strong> If lifetime is skipped, offer a $9.99/mo subscription later via email.
               </li>
            </ul>
          </Card>
        </div>
      </div>
    )
  },
  {
    id: 'retargeting-metrics',
    title: '10. Retargeting & Metrics',
    icon: BarChart3,
    component: () => (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <SectionHeader title="Retargeting & Metrics" icon={BarChart3} description="Plugging leaks and setting benchmarks." />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Retargeting Segments">
            <div className="space-y-4 mt-4">
               <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                 <span className="block text-zinc-200 font-bold mb-1">1. Visited, No Signup</span>
                 <p className="text-xs text-zinc-400"><strong>Ad Angle:</strong> "Did life get in the way? Your 7-day challenge is waiting."</p>
               </div>
               <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                 <span className="block text-zinc-200 font-bold mb-1">2. Signed up, Inactive (0 workouts)</span>
                 <p className="text-xs text-zinc-400"><strong>Ad Angle:</strong> "It only takes 15 minutes. Start Day 1 today."</p>
               </div>
               <div className="p-3 bg-zinc-950 rounded-lg border border-emerald-500/30">
                 <span className="block text-emerald-400 font-bold mb-1">3. Active Free Users</span>
                 <p className="text-xs text-zinc-400"><strong>Ad Angle:</strong> Testimonials from Premium. "Behind the scenes of the Pro masterclass."</p>
               </div>
            </div>
          </Card>
          <Card title="Funnel Benchmarks">
            <div className="space-y-4 mt-4">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                 <span className="text-zinc-300 text-sm">Ad Click-Through Rate (CTR)</span>
                 <span className="text-white font-mono font-bold">1.5% - 2.5%</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                 <span className="text-zinc-300 text-sm">Landing Page Conversion</span>
                 <span className="text-white font-mono font-bold">35% - 45%</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                 <span className="text-zinc-300 text-sm">One-Time Offer (OTO) Take Rate</span>
                 <span className="text-emerald-400 font-mono font-bold">3% - 5%</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                 <span className="text-zinc-300 text-sm">Day 1 Activation (Started Workout)</span>
                 <span className="text-white font-mono font-bold">&gt; 50%</span>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-zinc-300 text-sm">Day 7 Retention</span>
                 <span className="text-white font-mono font-bold">&gt; 20%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }
];
