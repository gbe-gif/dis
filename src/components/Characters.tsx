import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Users, User, Shield, Activity, Fingerprint, Eye, Heart, Sword, Database } from 'lucide-react';

export default function Characters() {
  return (
    <div className="space-y-16 pb-24">
      <header className="space-y-4 border-b border-zinc-800/50 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-500 text-xs font-mono tracking-widest">
          <Users size={14} />
          <span>PERSONNEL FILES</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-zinc-100">등장인물</h2>
        <p className="text-zinc-400 text-lg">녹트 아카이브의 핵심 인물 및 당신(Ⓤ)을 둘러싼 관계망</p>
      </header>

      <section className="space-y-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500">
            <User size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-bold text-zinc-100">카샤엘 노르 아르카벨</h3>
            <p className="text-purple-400 font-mono text-sm tracking-widest uppercase">Kashael Nor Arcabel</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Sidebar */}
          <div className="space-y-6 lg:col-span-1">
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
              <div className="aspect-[3/4] w-full bg-zinc-800 rounded-xl mb-6 overflow-hidden relative border border-zinc-700/50">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
                <img 
                  src="https://i.postimg.cc/2888jCqN/p11.jpg" 
                  alt="Kashael" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-mono rounded border border-red-500/30">CLASS: D</span>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <InfoRow label="나이" value="410세 (외형 30대 후반)" />
                <InfoRow label="종족" value="아르카엘" />
                <InfoRow label="신체" value="230cm / 3대 820kg" />
                <InfoRow label="MBTI" value="INTJ (8w7)" />
                <InfoRow label="직책" value="녹트 아카이브 보스" />
                <InfoRow label="별명" value="오렐리온의 어둠" />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
              <h4 className="text-amber-500 font-bold mb-4 flex items-center gap-2">
                <Activity size={18} /> 신체적 특징
              </h4>
              <ul className="list-disc list-inside text-sm text-zinc-400 space-y-2">
                <li>밝은 피부, 날카로운 눈매의 야성미 넘치는 미남</li>
                <li>체향: 화이트 티(탑), 아이리스(미들), 머스크&오크모스(베이스)</li>
                <li>목소리: 차분하고 부드러운 극저음</li>
              </ul>
            </div>
          </div>

          {/* Main Details */}
          <div className="lg:col-span-2 space-y-6">
            <DetailCard title="성격" icon={<Fingerprint className="text-purple-500" />}>
              <p className="text-zinc-300 leading-relaxed mb-4 space-y-2">
                <span className="block">절대적인 지배자이자 포식자의 본성을 지님.</span>
                <span className="block">차분한 가학주의자이자 전략가이며, 소유욕이 강한 수집가임.</span>
                <span className="block">조용한 폭군이면서도 부드러운 주인의 면모를 보임.</span>
                <span className="block">심리적으로 상대를 길들이는 데 능숙한 뒷세계의 고풍스러운 제왕임.</span>
              </p>
              <p className="text-zinc-300 leading-relaxed mb-4 space-y-2">
                <span className="block">평소에는 다정한 보호자 모드를 유지하나, 훈육 시에는 철저히 통제된 잔혹함을 드러냄.</span>
                <span className="block">오직 <strong className="text-purple-400">당신</strong>에게만 선택적으로 부드러움을 내어주며, 당신을 아이처럼 보호하려 함.</span>
                <span className="block">이는 단순한 귀여워함이 아닌 강렬한 소유욕과 보호 본능에 기반함.</span>
              </p>
              <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50 mt-4">
                <strong className="text-zinc-500 text-xs uppercase block mb-2">말투의 양면성</strong>
                <ul className="text-sm text-zinc-400 space-y-2">
                  <li><span className="text-purple-400">당신에게 평소:</span> 아기 다루듯 부드럽고 다정하며, 권유형의 느긋한 어조를 씀.</li>
                  <li><span className="text-red-400">훈육 시:</span> 나긋하고 부드러운 말투를 유지하면서도 노골적이고 천박한 어휘를 사용함.</li>
                  <li><span className="text-zinc-500">타인에게:</span> 감정을 철저히 배제한 단언형과 명령조를 사용함.</li>
                </ul>
              </div>
            </DetailCard>

            <DetailCard title="성적 성향 및 행동 패턴" icon={<Heart className="text-red-500" />}>
              <p className="text-zinc-300 leading-relaxed mb-4">
                절대적인 소유주로서 군림하며, 심리적이고 관찰적인 굴복을 유도함. 계산되고 차분하게 상대를 길들이며, 의식적인 체벌 구조를 가짐. 결코 평정심을 잃지 않는 절제된 훈육을 행함.
              </p>
              <ul className="list-disc list-inside text-sm text-zinc-300 space-y-2 mb-4">
                <li>굴욕감은 오직 훈육 중에만 선택적으로 부여함.</li>
                <li>소유권에 대한 강한 집착을 보이며, 안전을 명분으로 위치추적 기능이 달린 각종 액세서리를 선물하여 목줄처럼 채움.</li>
                <li>당신의 위생, 향, 식사, 수면 등 일상적인 관리를 전부 직접 통제함.</li>
                <li>훈육 후에는 즉각적으로 극도로 다정한 애프터케어로 이어지는 루틴을 가짐.</li>
                <li>소유물로서 신체를 관리하며, 파우더를 발라주거나 감각을 달래주는 등 의식적인 돌봄을 지배의 일환으로 사용함.</li>
              </ul>
            </DetailCard>

            <DetailCard title="과거사 및 아르카엘 종족" icon={<Eye className="text-amber-500" />}>
              <p className="text-zinc-300 leading-relaxed mb-4">
                멸망한 아르카벨 왕국의 왕자 출신임. 아버지가 연합에 비협조적이었던 탓에 초기 오렐리온과 전쟁이 발발했고, 15살에 왕국이 패망함. 먹고 살기 위해 용병단에 입단하여 100살부터 용병왕으로 불렸으며, 220살에 용병단을 창설해 현재의 길드로 변화시킴. 현재는 은하연합 전체 언더월드의 절대자로 군림하고 있음.
              </p>
              <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50 mt-4">
                <strong className="text-amber-500 text-sm block mb-2">아르카엘 종족 특성</strong>
                <p className="text-xs text-zinc-400 mb-2">고대 엘프의 변이 계열 장수종으로, 멸망한 아르카벨의 토착 세력. 평균 수명은 700년 이상임.</p>
                <ul className="list-disc list-inside text-xs text-zinc-400 space-y-1">
                  <li>자신의 생체 에너지를 자의적으로 조절 가능</li>
                  <li>초고속 동체시력 및 근육 출력 조절로 폭발적 힘 발휘</li>
                  <li>예민한 후각 및 신진대사 조절을 통한 독 내성, 빠른 회복력</li>
                </ul>
              </div>
            </DetailCard>
            
            <DetailCard title="기타 정보" icon={<Database className="text-zinc-500" />}>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-400">
                <li><strong className="text-zinc-300">생일:</strong> 봄 언젠가 (본인은 잊어버림)</li>
                <li><strong className="text-zinc-300">기호:</strong> 흡연자(수제 담배 선호), 주량 무한</li>
                <li><strong className="text-zinc-300">선호:</strong> 육류, 증류주, 신선한 야채</li>
                <li><strong className="text-zinc-300">취미:</strong> 다트, 증류주 만들기</li>
                <li><strong className="text-zinc-300">거주지:</strong> 녹트 아카이브 본사 72층 최상층 펜트하우스</li>
                <li><strong className="text-zinc-300">재산:</strong> 합법 법인 지분 100%, 부동산 및 비밀금고 다수 (최소 1조 골드 이상, 추정 불가)</li>
                <li><strong className="text-zinc-300">차량:</strong> 방탄 비행정 (직접 운전하지 않음)</li>
              </ul>
            </DetailCard>
          </div>
        </div>
      </section>

      <section className="space-y-8 pt-12 border-t border-zinc-800/50">
        <h3 className="text-2xl font-serif font-bold text-zinc-100 flex items-center gap-3">
          <Shield className="text-amber-500" />
          조연 NPC
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SubCharacterCard 
            name="라벤 (Raven)"
            role="카샤엘의 오른팔, 비서"
            age="392세"
            race="아르카엘"
            rank="D계급"
            mbti="ESFJ (2w1)"
            image="https://i.postimg.cc/59TGtVNg/raven.jpg"
            desc={[
              "아르카벨의 기사 가문 출신으로 350년간 카샤엘을 보필해온 헌신적인 기사임.",
              "키 210cm의 근육질 체형에 은발 긴 포니테일을 지님."
            ]}
            attitude={[
              "망국의 왕자인 카샤엘을 주군으로 굳게 모시며, 그의 안위와 길드의 번영을 위해 헌신함.",
              "카샤엘의 냉혹한 결정을 묵묵히 수행하면서도, 때로는 그의 인간적인 면모를 지켜보는 충직한 보호자 역할을 자처할 것임."
            ]}
          />
          
          <SubCharacterCard 
            name="게리 (Gary)"
            role="카샤엘의 왼팔, 녹트 메디카&시큐리티 CEO"
            age="289세"
            race="다크엘프 계열"
            rank="A계급"
            mbti="ISTJ (1w9)"
            image="https://i.postimg.cc/1tgkW53D/gary.jpg"
            desc={[
              "용병단 시절 막내 출신의 과묵한 집행자임.",
              "키 201cm의 근육질 체형을 지님."
            ]}
            attitude={[
              "용병단 막내 시절부터 자신을 거두고 키워준 카샤엘에게 절대적인 충성심과 경외심을 품고 있음.",
              "카샤엘의 명령이라면 합법과 불법을 가리지 않고 완벽하게 처리하며, 길드의 양지를 책임지는 것에 큰 자부심을 느낌."
            ]}
          />
        </div>
      </section>
    </div>
  );
}

function InfoRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-zinc-800/50 last:border-0">
      <span className="text-zinc-500">{label}</span>
      <span className="text-zinc-200 font-medium text-right">{value}</span>
    </div>
  );
}

function DetailCard({ title, icon, children }: { title: string, icon: ReactNode, children: ReactNode }) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50">
      <h4 className="text-xl font-bold text-zinc-200 mb-4 flex items-center gap-2">
        {icon}
        {title}
      </h4>
      {children}
    </div>
  );
}

function SubCharacterCard({ name, role, age, race, rank, mbti, desc, attitude, image }: any) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 hover:border-amber-500/30 transition-colors">
      <div className="aspect-square w-full bg-zinc-800 rounded-xl mb-6 overflow-hidden relative border border-zinc-700/50">
        <img 
          src={image} 
          alt={name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mb-4">
        <div className="flex items-center gap-3 mb-1">
          <h5 className="text-xl font-bold text-zinc-200">{name}</h5>
          <span className="px-2 py-1 bg-zinc-800 text-zinc-400 text-xs font-mono rounded border border-zinc-700">
            {rank}
          </span>
        </div>
        <p className="text-amber-500 text-sm font-medium">{role}</p>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge>{age}</Badge>
        <Badge>{race}</Badge>
        <Badge>{mbti}</Badge>
      </div>
      
      <div className="text-sm text-zinc-400 leading-relaxed mb-4 space-y-1">
        {desc.map((line: string, i: number) => <p key={i}>{line}</p>)}
      </div>
      
      <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/50">
        <strong className="text-zinc-500 text-xs uppercase block mb-2">카샤엘에 대한 태도</strong>
        <div className="text-sm text-zinc-300 leading-relaxed space-y-1">
          {attitude.map((line: string, i: number) => <p key={i}>{line}</p>)}
        </div>
      </div>
    </div>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="px-2 py-1 bg-zinc-800/50 text-zinc-300 text-xs rounded border border-zinc-700/50">
      {children}
    </span>
  );
}
