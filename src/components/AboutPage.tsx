import React from 'react';
import PayPalDonateButton from './PayPalDonateButton';

interface AboutPageProps {
    onBack: () => void;
    onNavigatePolicies: (type: string) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onBack, onNavigatePolicies }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen selection:bg-primary/30">
            {/* Navigation Header */}
            <nav className="sticky top-0 z-50 w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined text-white">pets</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight">Bouncy<span className="text-primary">Hachi</span></span>
                    </div>
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-primary/20 active:scale-95"
                    >
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        계산기로 돌아가기
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 pb-24">
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 to-transparent"></div>
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-block px-4 py-1.5 bg-red-500/10 rounded-full">
                            <span className="text-red-500 font-bold text-sm tracking-wide uppercase">Tax Guide 101 🐾</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                            해외직구가 <br />
                            처음이신가요? <span className="text-primary">Hachi</span>가 도와줄게요!
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                            복잡한 관세와 부가세, 어렵게 생각하지 마세요. 바운시하치가 똑똑하고 귀엽게 알려드릴게요!
                        </p>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl opacity-30"></div>
                        <div className="relative bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-700">
                            <div className="aspect-video bg-slate-100 dark:bg-slate-900 rounded-2xl flex items-center justify-center text-slate-400 overflow-hidden">
                                <div className="flex flex-col items-center gap-2">
                                    <span className="material-symbols-outlined text-8xl text-primary animate-bounce">rocket_launch</span>
                                    <span className="font-bold">BouncyHachi is here!</span>
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-100 p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3">
                                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                                    <span className="material-symbols-outlined text-white">calculate</span>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fast Estimate</p>
                                    <p className="text-lg font-bold text-slate-900">정확한 예상 세금</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Information Grid */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">세금 상식 한 입 🦴</h2>
                    <p className="text-slate-500 dark:text-slate-400">대한민국 통관 기준, 이것만 알면 끝!</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-xl flex flex-col items-center text-center hover:scale-105 transition-transform">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-primary text-3xl">account_balance</span>
                        </div>
                        <h3 className="text-xl font-bold mb-4">관세 (Duty)</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            국가 경계를 넘는 물품에 매기는 세금입니다. 품목에 따라 0%부터 13% 이상까지 다양해요!
                        </p>
                    </div>
                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-xl flex flex-col items-center text-center hover:scale-105 transition-transform">
                        <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-red-500 text-3xl">receipt_long</span>
                        </div>
                        <h3 className="text-xl font-bold mb-4">부가세 (VAT)</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            물건값과 관세를 합친 금액의 <span className="font-bold text-red-500">10%</span>가 붙습니다. 한국에서 쇼핑할 때 붙는 세금과 같아요.
                        </p>
                    </div>
                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-xl flex flex-col items-center text-center hover:scale-105 transition-transform">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 text-slate-600 dark:text-slate-300">
                            <span className="material-symbols-outlined text-3xl">gavel</span>
                        </div>
                        <h3 className="text-xl font-bold mb-4">면세 한도</h3>
                        <div className="w-full space-y-4">
                            <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                                <p className="text-[10px] font-bold text-primary uppercase">일반 국가</p>
                                <p className="text-2xl font-black">$150</p>
                            </div>
                            <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/10">
                                <p className="text-[10px] font-bold text-red-500 uppercase">미국 (목록통관)</p>
                                <p className="text-2xl font-black">$200</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="bg-slate-100/50 dark:bg-slate-900/50 py-24 border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-12 text-center">자주 묻는 질문 🐾</h2>
                    <div className="space-y-4">
                        {[
                            { q: '개인통관고유부호(PCCC)가 무엇인가요?', a: '해외직구 시 주민등록번호 대신 사용하는 13자리 번호입니다. 관세청 사이트에서 금방 발급받을 수 있어요!' },
                            { q: '한도에 배송비도 포함되나요?', a: '면세 여부를 판단할 때는 현지 가격과 현지 배송비만 봅니다. 한국으로 오는 국제 배송비는 포함되지 않으니 안심하세요!' },
                            { q: '선물로 받아도 세금을 내나요?', a: '네, 선물이라도 시장 가치를 기준으로 세금이 매겨집니다. 면세 한도를 넘으면 과세 대상이에요.' }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                                <p className="font-bold text-lg mb-2 flex items-center gap-2">
                                    <span className="text-primary text-xl font-black">Q.</span> {faq.q}
                                </p>
                                <p className="text-slate-600 dark:text-slate-400 pl-8">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="pt-20 pb-10">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="flex flex-col items-center gap-6 mb-12">
                        <PayPalDonateButton
                            amount="5.00"
                            onSuccess={(details) => alert(`간식 후원 감사합니다, ${details.payer.name.given_name}님! 🦴`)}
                        />
                        <p className="text-sm font-bold text-slate-500 italic">바운시하치에게 간식 쏘기 🦴</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-4 text-xs font-bold text-slate-400">
                        <button onClick={() => onNavigatePolicies('privacy')} className="hover:text-primary">개인정보처리방침</button>
                        <button onClick={() => onNavigatePolicies('terms')} className="hover:text-primary">이용약관</button>
                    </div>
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-sm">pets</span>
                        </div>
                        <span className="font-bold text-lg text-slate-900 dark:text-white">BouncyHachi Global</span>
                    </div>
                    <p className="text-slate-400 text-[10px]">© 2024 BouncyHachi. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default AboutPage;
