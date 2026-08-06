import { useState, useRef, useEffect } from 'react';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { initialChatMessages, aiResponses } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { ChatMessage } from '@/types';

const suggestions = [
  'What stream should I choose?',
  'Compare Software Engineer vs Data Scientist',
  'How do I close my System Design skill gap?',
  'Improve my resume ATS score',
  'Prepare for my next interview',
];

export function StudentChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: `u${Date.now()}`, role: 'user', text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply: ChatMessage = { id: `a${Date.now()}`, role: 'ai', text: aiResponses[messages.length % aiResponses.length], timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title="AI Career Mentor" subtitle="Chat with Aria — your personal AI career guide" />

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Chat */}
        <GlassCard className="lg:col-span-3 flex h-[600px] flex-col p-0">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ink-200/50 px-5 py-4 dark:border-ink-800/50">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow"><Icons.Sparkles className="h-5 w-5 text-white" /></div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-success-500 dark:border-ink-900" />
              </div>
              <div><p className="font-display text-sm font-bold">Aria</p><p className="text-[11px] text-success-600">Online · AI Mentor</p></div>
            </div>
            <Badge variant="brand"><Icons.Zap className="h-3 w-3" />AI Powered</Badge>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m) => (
              <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in`}>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${m.role === 'ai' ? 'bg-gradient-to-br from-brand-500 to-accent-500' : 'bg-ink-200 dark:bg-ink-700'}`}>
                  {m.role === 'ai' ? <Icons.Sparkles className="h-4 w-4 text-white" /> : <Icons.User className="h-4 w-4 text-ink-500" />}
                </div>
                <div className={`max-w-[75%] rounded-2xl p-3.5 ${m.role === 'ai' ? 'glass-soft' : 'bg-gradient-to-r from-brand-500 to-accent-500 text-white'}`}>
                  <p className="text-sm">{m.text}</p>
                  <p className={`mt-1 text-[10px] ${m.role === 'ai' ? 'text-ink-400' : 'text-white/70'}`}>{m.timestamp}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-3 animate-fade-in">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500"><Icons.Sparkles className="h-4 w-4 text-white" /></div>
                <div className="glass-soft rounded-2xl p-3.5"><div className="flex gap-1.5"><span className="h-2 w-2 animate-bounce rounded-full bg-ink-400" style={{ animationDelay: '0ms' }} /><span className="h-2 w-2 animate-bounce rounded-full bg-ink-400" style={{ animationDelay: '150ms' }} /><span className="h-2 w-2 animate-bounce rounded-full bg-ink-400" style={{ animationDelay: '300ms' }} /></div></div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          {messages.length < 3 && (
            <div className="border-t border-ink-200/50 px-5 py-3 dark:border-ink-800/50">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-ink-400">Try asking</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => <button key={s} onClick={() => send(s)} className="chip bg-brand-50 text-brand-700 transition hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-300">{s}</button>)}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-ink-200/50 p-4 dark:border-ink-800/50">
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
              <input className="input-field flex-1" placeholder="Ask Aria anything about your career..." value={input} onChange={(e) => setInput(e.target.value)} />
              <Button type="submit" disabled={!input.trim()} icon={<Icons.Send className="h-4 w-4" />}>Send</Button>
            </form>
          </div>
        </GlassCard>

        {/* Side panel */}
        <div className="space-y-4">
          <SectionCard title="About Aria" icon="Sparkles">
            <p className="text-xs text-ink-600 dark:text-ink-300">Your personal AI career mentor. Aria can help with stream selection, career exploration, skill planning, resume tips, interview prep, and more.</p>
            <div className="mt-3 space-y-2">
              {[{ icon: 'Compass', l: 'Stream & career guidance' }, { icon: 'Gauge', l: 'Skill gap analysis' }, { icon: 'FileText', l: 'Resume optimization' }, { icon: 'Mic', l: 'Interview preparation' }].map((f) => {
                const Icon = (Icons as any)[f.icon];
                return <div key={f.l} className="flex items-center gap-2 text-xs text-ink-600 dark:text-ink-300"><Icon className="h-4 w-4 text-brand-500" />{f.l}</div>;
              })}
            </div>
          </SectionCard>

          <SectionCard title="Chat Stats" icon="BarChart3">
            <div className="space-y-2">
              {[{ l: 'Sessions', v: '24' }, { l: 'Messages', v: '186' }, { l: 'Insights', v: '12' }].map((s) => <div key={s.l} className="flex justify-between text-xs"><span className="text-ink-500">{s.l}</span><span className="font-bold text-ink-800 dark:text-ink-100">{s.v}</span></div>)}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
