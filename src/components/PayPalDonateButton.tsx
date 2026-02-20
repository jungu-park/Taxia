import React, { useState } from 'react';
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";

interface PayPalDonateButtonProps {
    amount: string;
    onSuccess: (details: any) => void;
}

const PayPalDonateButton: React.FC<PayPalDonateButtonProps> = ({ amount, onSuccess }) => {
    const [{ isPending }] = usePayPalScriptReducer();
    const [showPayOptions, setShowPayOptions] = useState(false);
    const [error, setError] = useState<string | null>(null);

    return (
        <div className="w-full max-w-[400px]">
            {!showPayOptions ? (
                <button
                    onClick={() => {
                        setError(null);
                        setShowPayOptions(true);
                    }}
                    className="w-full flex items-center gap-4 bg-slate-800/80 hover:bg-slate-700/80 backdrop-blur-md p-5 rounded-3xl border border-slate-700 transition-all group text-left shadow-xl"
                >
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-white text-2xl">coffee</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Donation</span>
                        <span className="text-sm font-bold text-white">창작자에게 커피 한 잔 후원하기 ☕</span>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-primary">arrow_forward</span>
                    </div>
                </button>
            ) : (
                <div className="p-6 bg-white dark:bg-slate-800 rounded-3xl border border-primary/20 shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-slate-900 dark:text-white">후원 방식 선택</h4>
                        <button
                            onClick={() => setShowPayOptions(false)}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-400"
                        >
                            <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 font-medium">
                            결제 준비 중 오류가 발생했습니다. 다시 시도해주세요.
                        </div>
                    )}

                    {isPending && <div className="h-10 bg-slate-100 dark:bg-slate-700 animate-pulse rounded-xl mb-4" />}

                    <PayPalButtons
                        style={{ layout: "vertical", color: "blue", shape: "pill", label: "donate" }}
                        createOrder={(_data, actions) => {
                            return actions.order.create({
                                intent: "CAPTURE",
                                purchase_units: [
                                    {
                                        amount: {
                                            currency_code: "USD",
                                            value: amount,
                                        },
                                        description: "BouncyHachi Systems Donation (Coffee)"
                                    },
                                ],
                                application_context: {
                                    shipping_preference: "NO_SHIPPING",
                                    user_action: "PAY_NOW",
                                    brand_name: "BouncyHachi"
                                }
                            });
                        }}
                        onApprove={(_data, actions) => {
                            if (actions.order) {
                                return actions.order.capture().then((details) => {
                                    setShowPayOptions(false);
                                    onSuccess(details);
                                });
                            }
                            return Promise.reject("Order capture failed");
                        }}
                        onError={(err) => {
                            console.error("PayPal Error:", err);
                            setError(err.toString());
                        }}
                        onCancel={() => {
                            console.log("Payment cancelled");
                        }}
                    />
                    <p className="mt-4 text-[10px] text-center text-slate-400 font-medium">본 후원은 PayPal 보안 결제 시스템을 통해 안전하게 처리됩니다.</p>
                </div>
            )}
        </div>
    );
};

export default PayPalDonateButton;
