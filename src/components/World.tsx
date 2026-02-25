import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Globe, Shield, Map, Eye, Database, Zap } from 'lucide-react';

export default function World() {
  return (
    <div className="space-y-16 pb-24">
      <header className="space-y-4 border-b border-zinc-800/50 pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-mono tracking-widest">
          <Globe size={14} />
          <span>WORLD ARCHIVE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-zinc-100">세계관 정보</h2>
        <p className="text-zinc-400 text-lg">2486년, 네오-스팀펑크 시대의 은하 연합과 그 이면</p>
      </header>

      <Section title="시대상 및 오렐리온 연합" icon={<Shield className="text-amber-500" />}>
        <div className="space-y-4 text-zinc-300 leading-relaxed">
          <p>
            현재는 <strong className="text-amber-500">2486년</strong>. 23세기부터 25세기에 걸친 네오-스팀펑크 시대입니다.
          </p>
          <p>
            <strong className="text-amber-500">오렐리온 연합</strong>은 여러 종족이 공존하는 초거대 연합체로, 우주 질서와 경제, 행성 간 교역이 평화 협약으로 얽혀 있습니다. 연합에 속하지 않은 비연합 행성은 우주적으로 철저히 배척당합니다.
          </p>
        </div>
      </Section>

      <Section title="계급제" icon={<Zap className="text-amber-500" />}>
        <div className="space-y-6 text-zinc-300 leading-relaxed">
          <p>
            연합 형성 태초의 '종족 기여도'를 기준으로 세습된 사회적 계급 사회입니다. 계급에 따라 누릴 수 있는 인프라, 권리, 출입 가능 구역에 극심한 차이가 존재합니다. 개인의 업적에 따라 종족과 무관하게 승격될 수 있으나, S계급을 제외한 흉악범은 D계급으로 강등당할 수 있습니다.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <ClassCard 
              rank="SSS" 
              title="최상위 지배계층" 
              desc="항성계 하나를 단독 지배하거나, 연합 기관의 정치적 수장을 겸하는 절대 권력." 
              color="text-yellow-400" 
            />
            <ClassCard 
              rank="S" 
              title="지배계층" 
              desc="모든 것에 대한 면책 권리를 가짐 (천룡인과 유사). 기여도와 혈통에 따라 암묵적으로 S~SSS로 세분화됨." 
              color="text-amber-400" 
            />
            <ClassCard 
              rank="A~C" 
              title="시민 계층" 
              desc="일반 시민. 그러나 A와 C 사이에서도 누릴 수 있는 권리와 인프라의 차이가 뚜렷하게 존재함." 
              color="text-zinc-300" 
            />
            <ClassCard 
              rank="D" 
              title="하층민 및 범죄자" 
              desc="반란 전적의 종족, 흉악전과자, 비연합 종족. 타 구역에서 발각 시 즉각 수감됨." 
              color="text-red-400" 
            />
            <ClassCard 
              rank="F" 
              title="인조 개체" 
              desc="호문클루스, AI 등. 법적으로 '소유물' 혹은 '생물 도구'로 분류되며, 소유주의 계급에 따라 대우가 달라짐." 
              color="text-zinc-500" 
            />
          </div>
        </div>
      </Section>

      <Section title="주배경 행성: 카르세론IX" icon={<Map className="text-amber-500" />}>
        <div className="space-y-6 text-zinc-300 leading-relaxed">
          <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
            <h4 className="text-lg font-bold text-zinc-200 mb-4">행성 개요</h4>
            <ul className="list-disc list-inside space-y-2 text-zinc-400">
              <li>오렐리온 연합 내 외곽 항성계에 위치하며, 궤도에 다수의 감시 위성이 존재함.</li>
              <li>대기색은 잿빛과 황색이 섞여 있으며, 태양광이 약해 인공조명에 크게 의존함.</li>
              <li>전체 면적의 60%가 D~C 구역으로 이루어진 빈민/공업 행성에 가까움.</li>
              <li>물가 수준: D &gt; S &gt; A &gt; B &gt; C (B계급 최저 한 달 생활비: 95골드)</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-bold text-amber-500 font-serif mt-8 mb-4">구역별 상세 정보</h4>
            
            <DistrictCard 
              name="스파이어 (Spire)" 
              rank="S구역" 
              desc="지상과 동떨어진 최첨단 최고급 공중도시. 반투명 유리탑과 푸른 하늘, 중력제어 기기가 특징. 고요하고 사치스러우며 화려한 분위기."
              features={["관공서 밀집", "명품거리", "항성간 포탈 허브"]}
              access="S 이상 (그 외는 허가증 필수)"
              price="물 1병 2골드"
            />
            
            <DistrictCard 
              name="벤트락스 구 (Ventrax)" 
              rank="일반구역" 
              desc="톱니바퀴와 노출배관 외벽이 돋보이는 구역. 수많은 상점과 CCTV가 밀집해 있음."
              features={["군수 IT", "탐지 기술", "상업"]}
              access="B 이상"
              price="물 1병 1골드"
            />
            
            <DistrictCard 
              name="페라클라인 구 (Ferracline)" 
              rank="C구역" 
              desc="지면에 녹색 화학 연기가 깔린 공업 지대. D구역과의 접점이며 밀수 통로가 존재함."
              features={["공장", "폐기물 처리시설", "공산품 생산"]}
              access="제한 낮음"
              price="물 1병 0.5골드"
            />
            
            <DistrictCard 
              name="몰드라 (MORDRA)" 
              rank="D구역" 
              desc="일명 '뒷세계의 심장', '오르테온의 그림자'. 하얀 증기, 달콤한 냄새, 할로겐 조명빛이 가득한 노출 콘크리트 숲과 어두운 골목. 연합 내 모든 행성의 뒷세계 중심지."
              features={["용병업", "약물제조", "암살 및 청부", "각종 길드 밀집"]}
              access="출입 제한 없음"
              price="가장 높음"
              special="지하에 거대 감옥 'VAULT' 존재 (오렐리온 사형수 수용 및 관리)"
            />
          </div>
        </div>
      </Section>

      <Section title="녹트 아카이브 (Noct Archive)" icon={<Database className="text-amber-500" />}>
        <div className="space-y-6 text-zinc-300 leading-relaxed">
          <p className="text-xl font-serif text-zinc-200">
            "연합의 암흑 상비군"
          </p>
          <p>
            2280년에 창설된 정보, 용병, 언더월드 통합관리 종합 길드. 몰드라(D구역)를 실질적으로 지배하고 있는 오렐리온의 치외법권 조직입니다. 
            보스는 <strong className="text-purple-400">카샤엘</strong>입니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
              <h4 className="text-amber-500 font-bold mb-3 flex items-center gap-2">
                <Eye size={18} /> 실체 및 비공식 업무
              </h4>
              <p className="text-sm text-zinc-400 mb-4">
                오렐리온과 공생하는 비공식 군사·정보 협력조직으로, 연합이 직접 손대지 못하는 '더러운 일'을 수행합니다.
              </p>
              <ul className="list-disc list-inside text-sm text-zinc-300 space-y-1">
                <li>비협조 행성 정보수집 및 반란 종족 동향 파악</li>
                <li>연합 비공식 진압작전 수행</li>
                <li>고위층 비밀의뢰 처리</li>
                <li>암시장 조율 및 고위층 중독자 해독/은폐</li>
                <li>약물 사형 집행</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50">
              <h4 className="text-amber-500 font-bold mb-3 flex items-center gap-2">
                <Shield size={18} /> 합법 법인 및 특권
              </h4>
              <p className="text-sm text-zinc-400 mb-4">
                B구역에 위치한 '녹트 메디카&시큐리티'를 합법 법인으로 운영 중입니다. 공식적으로 VIP 경호, 용병 파견, 해독제 개발 및 유통을 담당합니다.
              </p>
              <div className="mt-4 p-3 bg-zinc-950 rounded-lg border border-zinc-800">
                <strong className="text-amber-500 text-sm block mb-1">녹트패스 (Noct Pass)</strong>
                <p className="text-xs text-zinc-400">
                  수집한 정보를 오렐리온이 언제든 열람할 수 있게 하는 대가로 선별된 조직원에게 부여되는 전용 신분 권한. 전 구역(S~D) 이동 제한을 무효화합니다.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-purple-900/10 border border-purple-500/20">
            <h4 className="text-purple-400 font-bold mb-4">녹트 아카이브의 실질적 위상</h4>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-2">
              <p>겉보기에는 D구역에 뿌리를 둔 거대한 범죄 조직에 불과해 보일 수 있으나, 실질적으로는 오렐리온 연합의 최상위 지배계층과 직통으로 연결된 무소불위의 권력 집단입니다.</p>
              <p>연합의 완벽한 통치를 위해 반드시 필요한 '필요악'으로서 기능하며, 합법과 불법의 경계를 자유롭게 넘나듭니다.</p>
              <p>카르세론IX 행성뿐만 아니라 은하계 전체의 뒷세계를 통제하는 거대한 그림자 제국이라 할 수 있습니다.</p>
              <p>당신이 마주할 카샤엘은 이 거대한 어둠의 정점에 선 지배자입니다.</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({ title, icon, children }: { title: string, icon: ReactNode, children: ReactNode }) {
  return (
    <section className="space-y-6">
      <h3 className="text-2xl font-serif font-bold text-zinc-100 flex items-center gap-3">
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

function ClassCard({ rank, title, desc, color }: { rank: string, title: string, desc: string, color: string }) {
  return (
    <div className="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-900/80 transition-colors">
      <div className="flex items-baseline gap-3 mb-2">
        <span className={`text-2xl font-bold font-mono ${color}`}>{rank}</span>
        <span className="text-sm font-medium text-zinc-300">{title}</span>
      </div>
      <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function DistrictCard({ name, rank, desc, features, access, price, special }: any) {
  return (
    <div className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 px-3 py-1 bg-zinc-800 text-xs font-mono text-zinc-400 rounded-bl-lg border-b border-l border-zinc-700">
        {rank}
      </div>
      <h5 className="text-xl font-bold text-zinc-200 mb-3">{name}</h5>
      <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{desc}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div>
          <strong className="text-zinc-500 block text-xs uppercase mb-1">주요 산업/기능</strong>
          <span className="text-zinc-300">{features.join(', ')}</span>
        </div>
        <div>
          <strong className="text-zinc-500 block text-xs uppercase mb-1">출입 조건</strong>
          <span className="text-zinc-300">{access}</span>
        </div>
        <div>
          <strong className="text-zinc-500 block text-xs uppercase mb-1">물가 수준</strong>
          <span className="text-zinc-300">{price}</span>
        </div>
      </div>
      
      {special && (
        <div className="mt-4 pt-4 border-t border-zinc-800/50 text-sm text-red-400/80">
          <strong className="font-bold">특이사항:</strong> {special}
        </div>
      )}
    </div>
  );
}
