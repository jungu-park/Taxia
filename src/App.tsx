import React, { useState, useEffect } from 'react';
import AboutPage from './components/AboutPage';
import PoliciesPage from './components/PoliciesPage';
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import PayPalDonateButton from './components/PayPalDonateButton';

type Currency = 'USD' | 'KRW' | 'JPY' | 'EUR';
type OriginCountry = 'USA' | 'OTHER';
type Page = 'home' | 'about' | 'privacy' | 'terms';

interface Category {
  name: string;
  dutyRate: number;
}

const CATEGORIES: Category[] = [
  { name: '전자제품 (노트북, 스마트폰) 📱', dutyRate: 0 },
  { name: '의류 및 패션잡화 👕', dutyRate: 0.13 },
  { name: '화장품 및 향수 💄', dutyRate: 0.065 },
  { name: '가공식품 (건강보조제) 💊', dutyRate: 0.08 },
  { name: '완구 및 취미용품 🧸', dutyRate: 0 },
  { name: '기타 품목 📦', dutyRate: 0.08 },
];

const DEFAULT_RATES: Record<Currency, number> = {
  USD: 1350,
  KRW: 1,
  JPY: 9.0,
  EUR: 1450,
};

const Calculator: React.FC<{ onNavigate: (p: Page) => void }> = ({ onNavigate }) => {
  const [price, setPrice] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [shipping, setShipping] = useState<string>('');
  const [originCountry, setOriginCountry] = useState<OriginCountry>('USA');
  const [category, setCategory] = useState<Category>(CATEGORIES[0]);
  const [exchangeRates, setExchangeRates] = useState<Record<Currency, number>>(DEFAULT_RATES);
  const [loading, setLoading] = useState<boolean>(true);

  const [customsDuty, setCustomsDuty] = useState<number>(0);
  const [vat, setVat] = useState<number>(0);
  const [totalTax, setTotalTax] = useState<number>(0);
  const [isTaxable, setIsTaxable] = useState<boolean>(false);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.frankfurter.app/latest?from=USD&to=KRW,JPY,EUR');
        const data = await response.json();
        if (data && data.rates) {
          const krwPerUsd = data.rates.KRW;
          const krwPerJpy = data.rates.KRW / data.rates.JPY;
          const krwPerEur = data.rates.KRW / data.rates.EUR;
          setExchangeRates({ USD: krwPerUsd, KRW: 1, JPY: krwPerJpy, EUR: krwPerEur });
        }
      } catch (error) {
        console.error("Exchange rate fetch failed, using defaults:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  const calculateTax = () => {
    const p = parseFloat(price) || 0;
    const s = parseFloat(shipping) || 0;
    const priceInUSD = (p * exchangeRates[currency]) / exchangeRates.USD;
    const shippingInUSD = (s * exchangeRates[currency]) / exchangeRates.USD;
    const totalUSD = priceInUSD + shippingInUSD;
    const threshold = originCountry === 'USA' ? 200 : 150;
    const taxable = totalUSD > threshold;
    setIsTaxable(taxable);
    if (taxable) {
      const baseKRW = (p + s) * exchangeRates[currency];
      const duty = baseKRW * category.dutyRate;
      const vatValue = (baseKRW + duty) * 0.10;
      setCustomsDuty(Math.round(duty));
      setVat(Math.round(vatValue));
      setTotalTax(Math.round(duty + vatValue));
    } else {
      setCustomsDuty(0); setVat(0); setTotalTax(0);
    }
  };

  return (
    <div className="layout-container flex h-full grow flex-col items-center">
      {/* Header Section */}
      <header className="w-full max-w-[1000px] px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-primary p-3 rounded-2xl text-white flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">calculate</span>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              글로벌 세금 계산기 <span className="text-primary">✨</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Powered by BouncyHachi</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('about')}
            className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary transition-colors bg-white/50 dark:bg-slate-800/50 px-4 py-2 rounded-full border border-slate-100 dark:border-slate-700 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-lg">help</span>
            사용 가이드
          </button>

          <div className="flex items-center gap-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-slate-400">실시간 환율</span>
              <span className="text-xs font-bold text-primary">1 USD = {loading ? '...' : exchangeRates.USD.toLocaleString()} KRW</span>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[1000px] px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-6">
            <div className="glass-panel mac-shadow rounded-[2rem] p-6 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <span className="material-symbols-outlined text-9xl">shopping_basket</span>
              </div>

              <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span className="bg-primary/10 p-2 rounded-xl text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">shopping_cart</span>
                </span>
                어떤 물건을 사시나요? 🛍️
              </h2>

              <div className="space-y-8">
                {/* Price & Currency */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                  <div className="sm:col-span-8">
                    <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 ml-1">물건 가격</label>
                    <div className="relative group">
                      <input
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border-2 border-transparent focus:border-primary/30 dark:focus:border-primary/50 rounded-2xl px-6 py-4 text-lg font-bold outline-none transition-all shadow-inner"
                        placeholder="0.00"
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                      />
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold">{currency}</div>
                    </div>
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 ml-1">결제 통화</label>
                    <select
                      className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-6 py-4 font-bold outline-none appearance-none transition-all cursor-pointer hover:border-primary/30 shadow-sm"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as Currency)}
                    >
                      <option value="USD">USD ($)</option>
                      <option value="KRW">KRW (₩)</option>
                      <option value="JPY">JPY (¥)</option>
                      <option value="EUR">EUR (€)</option>
                    </select>
                  </div>
                </div>

                {/* Shipping */}
                <div>
                  <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 ml-1">현지 배송비 🚚</label>
                  <input
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border-2 border-transparent focus:border-primary/30 dark:focus:border-primary/50 rounded-2xl px-6 py-4 text-lg font-bold outline-none transition-all shadow-inner"
                    placeholder="0.00"
                    type="number"
                    value={shipping}
                    onChange={(e) => setShipping(e.target.value)}
                  />
                </div>

                {/* Country Selector */}
                <div>
                  <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 ml-1">배송 출발지</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setOriginCountry('USA')}
                      className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300 ${originCountry === 'USA' ? 'border-primary bg-primary text-white shadow-xl shadow-primary/30 scale-[1.02]' : 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-800/50 hover:border-primary/30'}`}
                    >
                      <span className={`material-symbols-outlined ${originCountry === 'USA' ? 'text-white' : 'text-slate-400'}`}>flag</span>
                      <span className="font-bold">미국 (USA)</span>
                    </button>
                    <button
                      onClick={() => setOriginCountry('OTHER')}
                      className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all duration-300 ${originCountry === 'OTHER' ? 'border-primary bg-primary text-white shadow-xl shadow-primary/30 scale-[1.02]' : 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-800/50 hover:border-primary/30'}`}
                    >
                      <span className={`material-symbols-outlined ${originCountry === 'OTHER' ? 'text-white' : 'text-slate-400'}`}>public</span>
                      <span className="font-bold">기타 국가</span>
                    </button>
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 ml-1">품목 카테고리</label>
                  <div className="relative group">
                    <select
                      className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-6 py-4 font-bold outline-none appearance-none transition-all cursor-pointer hover:border-primary/30 shadow-sm"
                      value={category.name}
                      onChange={(e) => {
                        const selected = CATEGORIES.find(c => c.name === e.target.value);
                        if (selected) setCategory(selected);
                      }}
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.name} value={cat.name}>{cat.name}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none text-primary">
                      <span className="material-symbols-outlined">expand_more</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={calculateTax}
                className="w-full mt-10 bg-primary hover:bg-primary/90 text-white font-black py-5 px-8 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-2xl shadow-primary/40 hover:scale-[1.01] active:scale-[0.98]"
              >
                <span className="material-symbols-outlined">analytics</span>
                얼마나 나올까요? 계산하기
              </button>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
            <div className="glass-panel mac-shadow rounded-[2rem] p-8 md:p-10 border-t-4 border-t-primary flex flex-col items-center text-center h-fit relative">
              <div className="mb-6 p-4 bg-primary/10 rounded-full">
                <span className="material-symbols-outlined text-4xl text-primary">receipt_long</span>
              </div>

              <p className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-tighter">Estimated Tax Result</p>
              <h3 className="text-3xl font-black mb-6">총 예상 세금</h3>

              <div className="bg-gradient-to-br from-primary to-indigo-600 rounded-3xl p-8 w-full mb-8 shadow-xl shadow-primary/20 transform hover:scale-[1.03] transition-transform">
                <span className="text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-md">
                  ₩{totalTax.toLocaleString()}
                </span>
                <div className="flex items-center justify-center gap-2 mt-4 text-white/80">
                  <span className="material-symbols-outlined text-sm">info</span>
                  <p className="text-[11px] font-medium leading-tight">관세청의 실제 고지 금액과<br />차이가 있을 수 있습니다.</p>
                </div>
              </div>

              <div className="w-full space-y-5">
                <div className="flex items-center justify-between py-3 px-2 border-b-2 border-slate-50 dark:border-slate-800">
                  <span className="text-slate-500 font-bold">관세 (Duty)</span>
                  <span className="text-lg font-black dark:text-white">₩{customsDuty.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between py-3 px-2 border-b-2 border-slate-50 dark:border-slate-800">
                  <span className="text-slate-500 font-bold">부가세 (VAT 10%)</span>
                  <span className="text-lg font-black dark:text-white">₩{vat.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-3 px-2">
                  <span className="text-slate-500 font-bold">과세 여부</span>
                  <div className={`px-4 py-2 rounded-full font-black text-sm flex items-center gap-2 ${isTaxable ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                    <span className="material-symbols-outlined text-lg">{isTaxable ? 'warning' : 'check_circle'}</span>
                    {isTaxable ? '과세 대상' : '면세 대상'}
                  </div>
                </div>
              </div>

              <div className="mt-10 p-5 bg-primary/5 dark:bg-slate-900/40 rounded-2xl text-left w-full border border-primary/10">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl mt-0.5">help_center</span>
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {originCountry === 'USA' ? '🇺🇸 미국 직구: $200 초과 시 과세' : '🌍 기타 국가: $150 초과 시 과세'}
                    </p>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                      상품 가격과 현지 배송비를 합산한 금액으로 판정합니다. 면세 한도 이내라도 합산 과세에 주의하세요!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Ad Area */}
            <div className="w-full aspect-[4/1] bg-white/50 dark:bg-slate-900 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-2 text-slate-400 overflow-hidden relative group cursor-pointer hover:border-primary/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="material-symbols-outlined group-hover:animate-bounce">ads_click</span>
              <span className="text-[10px] font-black tracking-widest uppercase text-slate-300 dark:text-slate-600">STILL BUILDING... 🐶</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t-2 border-slate-100 dark:border-slate-800 pt-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <p className="text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest italic">BouncyHachi Systems</p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-bold text-slate-400">
              <button onClick={() => onNavigate('privacy')} className="hover:text-primary transition-colors">개인정보처리방침</button>
              <button onClick={() => onNavigate('terms')} className="hover:text-primary transition-colors">이용약관</button>
              <span className="text-slate-200 dark:text-slate-800">|</span>
              <p>© 2024 BouncyHachi. All rights reserved.</p>
            </div>
          </div>
          <PayPalDonateButton
            amount="5.00"
            onSuccess={(details: any) => alert(`간식 후원 감사합니다, ${details.payer.name.given_name}님! 🦴`)}
          />
        </footer>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  return (
    <PayPalScriptProvider options={{
      clientId: "ATLEyt0cKqbPoYhDuKBXFECmEPOuewjIlpR-d4_1ab6MJg3XhZgKRr-8gWpbR9Zyg4y9x-y4Bhu8nzqK",
      currency: "USD",
      intent: "capture",
      vault: false,
    }}>
      <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen selection:bg-primary/30">
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
          <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/15 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
          {currentPage === 'home' ? (
            <Calculator onNavigate={setCurrentPage} />
          ) : currentPage === 'about' ? (
            <AboutPage
              onBack={() => setCurrentPage('home')}
              onNavigatePolicies={(p) => setCurrentPage(p as Page)}
            />
          ) : (
            <PoliciesPage type={currentPage as 'privacy' | 'terms'} onBack={() => setCurrentPage('home')} />
          )}
        </div>
      </div>
    </PayPalScriptProvider>
  );
};

export default App;
