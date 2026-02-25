import { motion } from 'motion/react';
import { ChevronRight, ShieldAlert, Database, Fingerprint } from 'lucide-react';

export default function Home({ setTab }: { setTab: (tab: 'home' | 'world' | 'characters') => void }) {
  return (
    <div className="space-y-12">
      <header className="space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-mono tracking-widest">
          <ShieldAlert size={14} />
          <span>ACCESS LEVEL: RESTRICTED</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-zinc-100 leading-tight">
          지독한 재앙의<br />
          <span className="text-amber-500">애지중지 아가</span>가<br />
          되어버렸다
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed">
          2486년, 네오-스팀펑크 시대의 은하 연합 '오렐리온'. 
          그 이면에 도사린 거대한 어둠과 당신을 향한 위험하고도 다정한 집착의 기록.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button 
          onClick={() => setTab('world')}
          className="group relative p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-amber-500/30 transition-all duration-300 text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Database size={100} />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
              <Database size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-200 mb-2">세계관 아카이브</h3>
              <p className="text-zinc-500 text-sm">오렐리온 연합, 카르세론IX 행성, 그리고 녹트 아카이브의 실체에 대한 기밀 정보.</p>
            </div>
            <div className="flex items-center text-amber-500 text-sm font-medium">
              열람하기 <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>

        <button 
          onClick={() => setTab('characters')}
          className="group relative p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-purple-500/30 transition-all duration-300 text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <Fingerprint size={100} />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
              <Fingerprint size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-zinc-200 mb-2">인물 파일</h3>
              <p className="text-zinc-500 text-sm">오렐리온의 어둠 '카샤엘'과 그를 둘러싼 주요 인물들의 상세 프로필.</p>
            </div>
            <div className="flex items-center text-purple-500 text-sm font-medium">
              열람하기 <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/30">
        <h3 className="text-sm font-mono text-zinc-500 mb-4 uppercase tracking-widest">System Notice</h3>
        <p className="text-sm text-zinc-400 leading-relaxed">
          본 아카이브는 당신이 페르소나를 구축하고 세계관에 몰입할 수 있도록 제공되는 1급 기밀 문서입니다. 
          모든 정보는 녹트 아카이브의 감시 하에 있으며, 무단 유출 시 D구역 'VAULT'로 이송될 수 있습니다.
        </p>
      </div>
    </div>
  );
}
