'use client'

import { useState } from 'react'
import { CreditCard, IndianRupee, Download, Check, Star, Zap, Shield, Users, ArrowRight, Calendar, Clock, AlertTriangle } from 'lucide-react'
import GlassCard from '../../components/GlassCard'

const plans = [
  {
    name: 'Starter',
    price: 4999,
    period: '/month',
    description: 'Perfect for small teams getting started',
    icon: Zap,
    features: [
      'Up to 1,000 contacts',
      '10,000 email credits',
      '500 SMS credits',
      '5GB storage',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Downgrade',
    popular: false,
  },
  {
    name: 'Professional',
    price: 12999,
    period: '/month',
    description: 'For growing businesses with advanced needs',
    icon: Star,
    features: [
      'Up to 5,000 contacts',
      '50,000 email credits',
      '2,500 SMS credits',
      '25GB storage',
      'Advanced analytics & reports',
      'Priority email & chat support',
      'A/B testing',
      'API access',
    ],
    cta: 'Downgrade',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 29999,
    period: '/month',
    description: 'Unlimited power for large-scale operations',
    icon: Shield,
    features: [
      'Up to 10,000 contacts',
      '100,000 email credits',
      '5,000 SMS credits',
      '50GB storage',
      'Full analytics suite',
      'Dedicated account manager',
      'A/B testing',
      'Full API access',
      'Custom integrations',
      'SLA guarantee',
    ],
    cta: 'Current Plan',
    popular: false,
  },
]

const usageData = [
  { label: 'Contacts', used: 5000, total: 10000, unit: '' },
  { label: 'Email Credits', used: 45000, total: 100000, unit: '' },
  { label: 'SMS Credits', used: 2000, total: 5000, unit: '' },
  { label: 'Storage', used: 15, total: 50, unit: 'GB' },
]

const billingHistory = [
  { date: '15 Jul 2026', amount: 29999, status: 'Paid', invoice: 'INV-2026-0078' },
  { date: '15 Jun 2026', amount: 29999, status: 'Paid', invoice: 'INV-2026-0065' },
  { date: '15 May 2026', amount: 29999, status: 'Paid', invoice: 'INV-2026-0051' },
  { date: '15 Apr 2026', amount: 29999, status: 'Paid', invoice: 'INV-2026-0039' },
  { date: '15 Mar 2026', amount: 12999, status: 'Paid', invoice: 'INV-2026-0024' },
  { date: '15 Feb 2026', amount: 12999, status: 'Paid', invoice: 'INV-2026-0011' },
]

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState('Enterprise')

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-6 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Billing & Subscription</h1>
            <p className="text-gray-400 mt-1">Manage your plan, usage, and payment details</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-sm font-medium">Active Subscription</span>
            </div>
          </div>
        </div>

        {/* Current Plan & Usage */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Plan */}
          <GlassCard className="lg:col-span-1">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Current Plan</p>
                  <h3 className="text-xl font-bold text-white">Enterprise</h3>
                </div>
              </div>

              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold text-white">₹29,999</span>
                <span className="text-gray-400 text-sm">/month</span>
              </div>

              <div className="space-y-2 mb-6">
                {plans[2].features.slice(0, 5).map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <p className="text-xs text-amber-300">Next billing date: 15 Aug 2026</p>
              </div>
            </div>
          </GlassCard>

          {/* Usage Meters */}
          <GlassCard className="lg:col-span-2">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Usage This Billing Cycle</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {usageData.map((item, i) => {
                  const pct = (item.used / item.total) * 100
                  const isHigh = pct > 80
                  return (
                    <div key={i} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-300">{item.label}</span>
                        <span className="text-sm text-gray-400">
                          {item.used.toLocaleString()}{item.unit ? ` ${item.unit}` : ''} / {item.total.toLocaleString()}{item.unit ? ` ${item.unit}` : ''}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isHigh
                              ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                              : 'bg-gradient-to-r from-violet-500 to-purple-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs ${isHigh ? 'text-amber-400' : 'text-gray-500'}`}>
                          {pct.toFixed(0)}% used
                        </span>
                        {isHigh && (
                          <span className="text-xs text-amber-400">Consider upgrading</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Plan Comparison */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon
              const isCurrent = plan.name === selectedPlan
              return (
                <GlassCard key={plan.name} className={plan.popular ? 'ring-2 ring-violet-500/50' : ''}>
                  <div className="p-6 flex flex-col h-full">
                    {plan.popular && (
                      <div className="flex items-center gap-1.5 mb-4">
                        <Star className="w-4 h-4 text-violet-400 fill-violet-400" />
                        <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Most Popular</span>
                      </div>
                    )}
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isCurrent
                          ? 'bg-gradient-to-br from-violet-500 to-purple-600'
                          : 'bg-white/5'
                      }`}>
                        <Icon className={`w-5 h-5 ${isCurrent ? 'text-white' : 'text-gray-400'}`} />
                      </div>
                      <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">{plan.description}</p>
                    <div className="flex items-baseline gap-1 mb-6">
                      <IndianRupee className="w-5 h-5 text-white" />
                      <span className="text-3xl font-bold text-white">{plan.price.toLocaleString('en-IN')}</span>
                      <span className="text-gray-400 text-sm">{plan.period}</span>
                    </div>
                    <div className="space-y-2.5 mb-6 flex-1">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      className={`w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                        isCurrent
                          ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white cursor-default'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                      }`}
                    >
                      {isCurrent ? 'Current Plan' : plan.price > 29999 ? 'Upgrade' : plan.price < 29999 ? 'Downgrade' : 'Switch Plan'}
                    </button>
                  </div>
                </GlassCard>
              )
            })}
          </div>
        </div>

        {/* Payment & History */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Method */}
          <GlassCard>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Payment Method</h3>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <span className="text-white text-xs font-bold tracking-wider">VISA</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">•••• •••• •••• 4242</p>
                    <p className="text-gray-400 text-sm">Expires 08/2028</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Billing email</span>
                  <span className="text-gray-300">finance@educationgateway.in</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Billing cycle</span>
                  <span className="text-gray-300">Monthly</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Next billing</span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-gray-300">15 Aug 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Billing History */}
          <GlassCard className="lg:col-span-2">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Billing History</h3>
                <button className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors">
                  <Download className="w-4 h-4" />
                  Export All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider pb-3">Date</th>
                      <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider pb-3">Invoice</th>
                      <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider pb-3">Amount</th>
                      <th className="text-left text-xs font-medium text-gray-400 uppercase tracking-wider pb-3">Status</th>
                      <th className="text-right text-xs font-medium text-gray-400 uppercase tracking-wider pb-3">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {billingHistory.map((entry, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="py-3.5 text-gray-300">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-gray-500" />
                            {entry.date}
                          </div>
                        </td>
                        <td className="py-3.5 text-gray-400 font-mono text-xs">{entry.invoice}</td>
                        <td className="py-3.5 text-white font-medium">₹{entry.amount.toLocaleString('en-IN')}</td>
                        <td className="py-3.5">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                            entry.status === 'Paid'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              entry.status === 'Paid' ? 'bg-emerald-400' : 'bg-amber-400'
                            }`} />
                            {entry.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all text-xs font-medium border border-white/5 hover:border-white/10">
                            <Download className="w-3.5 h-3.5" />
                            PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Footer CTA */}
        <GlassCard>
          <div className="p-8 text-center">
            <div className="max-w-xl mx-auto">
              <Users className="w-10 h-10 text-violet-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Need more capacity?</h3>
              <p className="text-gray-400 text-sm mb-6">
                Contact our sales team for custom enterprise pricing, volume discounts, or tailored solutions for your organization.
              </p>
              <div className="flex items-center justify-center gap-4">
                <button className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-medium text-sm hover:from-violet-600 hover:to-purple-700 transition-all">
                  Contact Sales
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 text-gray-300 font-medium text-sm hover:bg-white/10 hover:text-white border border-white/10 transition-all">
                  <CreditCard className="w-4 h-4" />
                  Update Payment
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
