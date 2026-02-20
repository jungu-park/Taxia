import React from 'react';

interface PoliciesPageProps {
    onBack: () => void;
    type: 'privacy' | 'terms';
}

const PoliciesPage: React.FC<PoliciesPageProps> = ({ onBack, type }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
            <nav className="sticky top-0 z-50 w-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
                    <button onClick={onBack} className="flex items-center gap-2 text-primary font-bold">
                        <span className="material-symbols-outlined">arrow_back</span>
                        뒤로 가기
                    </button>
                    <span className="font-bold">{type === 'privacy' ? '개인정보처리방침' : '이용약관'}</span>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12">
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    {type === 'privacy' ? (
                        <>
                            <h1 className="text-3xl font-black mb-8">개인정보처리방침</h1>
                            <p className="text-slate-500 mb-6 font-medium tracking-tight italic">최종 수정일: 2024년 2월 20일</p>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">1. 수집하는 개인정보 항목</h2>
                                <p>본 서비스는 통상적인 이용 과정에서 이름, 연락처 등의 개인정보를 직접 수집하지 않습니다. 다만, 환율 정보 제공 및 결제 연동 등을 위해 쿠키 및 접속 로그가 발생할 수 있습니다.</p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">2. 개인정보 수집 및 이용 목적</h2>
                                <p>수집된 정보는 다음의 목적을 위해 활용됩니다:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>서비스 이용 기록 분석을 통한 품질 개선</li>
                                    <li>부정 이용 방지</li>
                                    <li>글로벌 결제 서비스(PayPal)와의 인터페이스 연동</li>
                                </ul>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">3. 제3자 제공 및 위탁</h2>
                                <p>본 서비스는 원칙적으로 사용자의 정보를 외부에 제공하지 않습니다. 결제 진행 시 사용자가 동의한 경우에 한해 결제 대행사(PayPal)에 필요한 정보가 제공됩니다.</p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">4. 개인정보의 보유 및 이용기간</h2>
                                <p>관련 법령에 따라 고지된 기간 동안 보관하며, 그 외의 정보는 이용 목적 달성 시 지체 없이 파기합니다.</p>
                            </section>
                        </>
                    ) : (
                        <>
                            <h1 className="text-3xl font-black mb-8">이용약관</h1>
                            <p className="text-slate-500 mb-6 font-medium tracking-tight italic">최종 수정일: 2024년 2월 20일</p>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">제1조 (목적)</h2>
                                <p>본 약관은 BouncyHachi(이하 "서비스")가 제공하는 인터넷 관련 서비스의 이용 조건 및 절차에 관한 기본적인 사항을 규정함을 목적으로 합니다.</p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">제2조 (계산 결과의 참고성)</h2>
                                <p>본 서비스가 제공하는 관세 및 부가세 계산 결과는 예상치이며, 실제 관세청 고지 금액과 차이가 있을 수 있습니다. 모든 결정의 책임은 사용자 본인에게 있으며, 서비스는 그로 인한 손해에 책임을 지지 않습니다.</p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">제3조 (서비스 중단)</h2>
                                <p>데이터 제공처(환율 API 등)의 사정이나 기술적 결함으로 인해 서비스가 일시 중단될 수 있습니다.</p>
                            </section>

                            <section className="mb-8">
                                <h2 className="text-xl font-bold mb-4">제4조 (지적 재산권)</h2>
                                <p>본 서비스에 포함된 모든 콘텐츠, 로고(BouncyHachi), 디자인은 법적 보호를 받는 지적 재산입니다.</p>
                            </section>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
};

export default PoliciesPage;
