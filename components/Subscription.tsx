
import React, { useState } from 'react';
import { PLANS } from '../constants';
import { useData } from '../context/DataContext';
import { Check, Zap } from 'lucide-react';
import { RazorpayOptions } from '../types';

export const Subscription: React.FC = () => {
  const { user, subscribe } = useData();
  const [showPlans, setShowPlans] = useState(false);

  const handleSubscribe = (plan: typeof PLANS[0]) => {
    if (!user) {
      alert("Please login first");
      return;
    }

    if (plan.price === 0) {
      alert("You are now on the free plan!");
      subscribe();
      return;
    }

    // Mock Razorpay Integration
    const options: RazorpayOptions = {
      key: "rzp_test_123456789", // Mock Key
      amount: plan.price * 100, // Amount in smallest currency unit
      currency: "USD",
      name: "NexusCRM",
      description: `${plan.name} Subscription`,
      image: "https://via.placeholder.com/150",
      handler: function (response: any) {
        console.log("Payment Successful", response);
        subscribe();
        alert(`Payment Successful! Welcome to ${plan.name}. Payment ID: ${response.razorpay_payment_id}`);
      },
      prefill: {
        name: user.name,
        email: user.email,
        contact: "9999999999"
      },
      theme: {
        color: "#4f46e5"
      }
    };

    if ((window as any).Razorpay) {
      const rzp1 = new (window as any).Razorpay(options);
      rzp1.open();
      
      // Fallback for demo if key is invalid:
      rzp1.on('payment.failed', function (response: any){
        subscribe();
        alert("Demo Mode: Payment Simulated Successfully!");
      });
    } else {
      alert("Razorpay SDK not loaded. Check internet connection.");
    }
  };

  // Render Plans if user clicks "Buy Now" or is already subscribed
  if (user?.isSubscribed || showPlans) {
    return (
        <div className="p-8 h-full overflow-y-auto bg-slate-50">
            <div className="text-center max-w-2xl mx-auto mb-12">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h1>
                <p className="text-slate-500 text-lg">Choose the plan that fits your growth. Upgrade or downgrade at any time.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {PLANS.map((plan) => (
                <div key={plan.name} className={`bg-white rounded-2xl shadow-lg border p-8 flex flex-col relative ${plan.name === 'Pro' ? 'border-indigo-500 ring-2 ring-indigo-100 scale-105 z-10' : 'border-slate-100'}`}>
                    {plan.name === 'Pro' && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <Zap className="h-3 w-3" /> Most Popular
                    </div>
                    )}
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <div className="mt-4 mb-6">
                    <span className="text-4xl font-bold text-slate-900">${plan.price}</span>
                    <span className="text-slate-500">/month</span>
                    </div>
                    
                    <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-slate-600">
                        <Check className="h-5 w-5 text-green-500 shrink-0" />
                        <span className="text-sm">{feature}</span>
                        </li>
                    ))}
                    </ul>

                    <button
                    onClick={() => handleSubscribe(plan)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                        plan.name === 'Pro' 
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                    >
                    {plan.price === 0 ? 'Get Started' : 'Subscribe Now'}
                    </button>
                </div>
                ))}
            </div>
            
            <div className="mt-8 text-center">
                <button onClick={() => setShowPlans(false)} className="text-slate-500 hover:text-slate-700 underline text-sm">
                    Back to Account Overview
                </button>
            </div>
        </div>
    );
  }

  // Default Empty State for "Your Account"
  return (
    <div className="flex flex-col h-full bg-white">
        <div className="px-8 py-4 border-b border-slate-200 flex items-center gap-8">
            <h1 className="text-xl font-normal text-slate-800 pb-2 border-b-2 border-[#0176d3]">Your Account</h1>
            <span className="text-sm font-medium text-slate-500 cursor-pointer hover:text-slate-700">Billing History</span>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
            <div className="mb-8">
                {/* Custom SVG Illustration imitating the screenshot */}
                <div className="relative w-56 h-48 mx-auto">
                     <svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                        {/* Background Elements */}
                        <path d="M40 140 L20 160 L40 160 Z" fill="#b3d7ff" opacity="0.5" />
                        <path d="M160 140 L180 160 L160 160 Z" fill="#b3d7ff" opacity="0.5" />
                        <circle cx="100" cy="90" r="70" stroke="#e0e0e0" strokeWidth="2" strokeDasharray="4 4" />
                        <path d="M100 20 V50 M100 130 V160 M30 90 H60 M140 90 H170" stroke="#e0e0e0" strokeWidth="2" strokeLinecap="round" />
                        
                        {/* Main Compass/Clock Icon */}
                        <circle cx="100" cy="90" r="40" stroke="#90c2f8" strokeWidth="3" fill="white" />
                        <circle cx="100" cy="90" r="3" fill="#0176d3" />
                        <path d="M100 90 L115 75" stroke="#0176d3" strokeWidth="3" strokeLinecap="round" />
                        <path d="M100 90 L90 110" stroke="#90c2f8" strokeWidth="3" strokeLinecap="round" />
                        
                        {/* Decorative Clouds/Plants */}
                        <path d="M20 140 Q30 120 50 140 T80 140" stroke="#b3d7ff" strokeWidth="2" fill="none" />
                        <path d="M120 140 Q140 120 160 140 T190 140" stroke="#b3d7ff" strokeWidth="2" fill="none" />
                        
                        {/* Bottom Line */}
                        <line x1="50" y1="160" x2="150" y2="160" stroke="#e0e0e0" strokeWidth="2" strokeLinecap="round" />
                     </svg>
                </div>
            </div>
            
            <h2 className="text-2xl font-light text-slate-600 mb-3">You haven't subscribed yet</h2>
            <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
                When you subscribe, you can manage your plan, licenses and billing information right here.
            </p>
            
            <button 
                onClick={() => setShowPlans(true)}
                className="bg-[#0176d3] hover:bg-blue-700 text-white px-8 py-2.5 rounded-full font-medium transition-colors shadow-sm"
            >
                Buy Now
            </button>
        </div>
    </div>
  );
};
