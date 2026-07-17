'use client';
import { useState } from 'react';
import { HelpCircle, Search, Book, MessageSquare, Mail, Phone, ChevronRight, ChevronDown, ExternalLink, Video, FileText, Zap, Play, Headphones, Target, BarChart3 } from 'lucide-react';
import GlassCard from '../../components/GlassCard';

const categories = [
  { icon: Zap, label: 'Getting Started', desc: 'Platform setup & onboarding guides', color: '#2563EB', articles: 12 },
  { icon: MessageSquare, label: 'Social Media', desc: 'Scheduling, posting & engagement tools', color: '#22C55E', articles: 18 },
  { icon: Target, label: 'Ads Manager', desc: 'Campaign creation & optimization', color: '#F59E0B', articles: 15 },
  { icon: Headphones, label: 'CRM', desc: 'Contact management & pipelines', color: '#7C3AED', articles: 10 },
  { icon: Mail, label: 'Email Marketing', desc: 'Templates, sequences & automations', color: '#EC4899', articles: 14 },
  { icon: BarChart3, label: 'Analytics', desc: 'Dashboards, reports & tracking', color: '#06B6D4', articles: 11 },
  { icon: Search, label: 'SEO', desc: 'Keyword research & optimization', color: '#22C55E', articles: 9 },
  { icon: FileText, label: 'API Docs', desc: 'Developer guides & API references', color: '#EF4444', articles: 7 },
];

const popularArticles = [
  { title: 'How to set up your first campaign in under 5 minutes', category: 'Getting Started', views: '12.4K' },
  { title: 'Connecting Instagram & Facebook Business accounts', category: 'Social Media', views: '9.8K' },
  { title: 'Understanding your analytics dashboard metrics', category: 'Analytics', views: '8.2K' },
  { title: 'Creating automated email sequences for education leads', category: 'Email Marketing', views: '7.5K' },
  { title: 'How to import and segment your student database', category: 'CRM', views: '6.9K' },
  { title: 'Setting up retargeting pixels on your landing pages', category: 'Ads Manager', views: '6.1K' },
  { title: 'Integrating WhatsApp Business for instant lead replies', category: 'Social Media', views: '5.7K' },
  { title: 'Using AI Assistant to generate ad copy variations', category: 'Getting Started', views: '5.3K' },
];

const faqData = [
  {
    q: 'How do I get started with Education Gateway?',
    a: 'After signing up, head to Settings and complete your institution profile. Then connect your social media accounts, upload your branding assets, and run the Setup Wizard to configure your first automated campaign. The entire onboarding takes about 10 minutes.'
  },
  {
    q: 'Can I connect multiple social media accounts?',
    a: 'Yes. Education Gateway supports unlimited connections across Instagram, Facebook, LinkedIn, YouTube, Twitter/X, and Google Business. Each account can have independent posting schedules, content calendars, and analytics tracking under your unified dashboard.'
  },
  {
    q: 'How does the AI Content Generator work?',
    a: 'The AI Content Generator uses GPT-powered models trained on education marketing data. Provide a topic, tone, and target audience, and it produces platform-optimized posts, ad copy, email subjects, and blog outlines. You can regenerate, edit, and schedule content directly from the output panel.'
  },
  {
    q: 'What ad platforms does Ads Manager support?',
    a: 'Ads Manager integrates with Meta Ads (Facebook & Instagram), Google Ads, LinkedIn Ads, and YouTube Ads. You can create, launch, monitor, and optimize campaigns for all platforms from a single interface with unified budget allocation and cross-platform performance comparisons.'
  },
  {
    q: 'How is pricing structured for Education Gateway?',
    a: 'We offer tiered plans: Starter (1 user, 3 social accounts, basic analytics), Growth (5 users, unlimited accounts, AI assistant, ads manager), and Enterprise (unlimited users, API access, dedicated support, custom integrations). All plans include a 14-day free trial with no credit card required.'
  },
  {
    q: 'Can I automate student lead follow-ups?',
    a: 'Absolutely. Use the CRM workflow builder to create automated sequences triggered by form submissions, ad clicks, or landing page visits. Leads are scored automatically, assigned to counselors, and nurtured via personalized email, WhatsApp, and SMS sequences until they convert.'
  },
  {
    q: 'What analytics and reports are available?',
    a: 'The Analytics module provides real-time dashboards for website traffic, campaign performance, social engagement, lead funnel metrics, and ROI tracking. You can schedule automated reports (daily, weekly, monthly) delivered via email, and export data as PDF or CSV for board presentations.'
  },
  {
    q: 'Is there an API for custom integrations?',
    a: 'Yes, Education Gateway offers a RESTful API with full documentation. You can push/pull leads, trigger automations, query analytics, and manage campaigns programmatically. API access is available on the Enterprise plan with generous rate limits and webhook support.'
  },
  {
    q: 'How do I set up the WhatsApp automation module?',
    a: 'Navigate to the WhatsApp module, connect your WhatsApp Business API number, and configure template messages. You can build chatbot flows for FAQs, create broadcast campaigns, and set up triggered responses tied to CRM events. Verification with Meta takes 24-48 hours.'
  },
  {
    q: 'Can I manage multiple campuses or institutions?',
    a: 'Yes. The multi-location feature lets you manage separate brand profiles, each with its own team, campaigns, analytics, and budgets. A parent account provides consolidated reporting across all locations with drill-down capability into individual campus performance.'
  },
];

const videos = [
  { title: 'Platform Walkthrough', duration: '12:34', category: 'Getting Started', thumbnail: '🎬' },
  { title: 'Social Media Scheduling Masterclass', duration: '18:22', category: 'Social Media', thumbnail: '📱' },
  { title: 'Building High-Converting Ad Campaigns', duration: '24:15', category: 'Ads Manager', thumbnail: '🎯' },
  { title: 'CRM Pipeline Setup & Lead Scoring', duration: '15:48', category: 'CRM', thumbnail: '📊' },
  { title: 'Email Automation Sequences Explained', duration: '20:07', category: 'Email Marketing', thumbnail: '📧' },
  { title: 'Reading Your Analytics Dashboard', duration: '16:55', category: 'Analytics', thumbnail: '📈' },
  { title: 'SEO Toolkit: Keyword Research Guide', duration: '22:30', category: 'SEO', thumbnail: '🔍' },
  { title: 'API Integration Crash Course', duration: '28:10', category: 'API Docs', thumbnail: '⚙️' },
];

const docLinks = [
  { title: 'Quick Start Guide', desc: 'Get up and running in minutes', icon: Zap },
  { title: 'Feature Documentation', desc: 'In-depth guides for every module', icon: Book },
  { title: 'API Reference', desc: 'Endpoints, auth & code samples', icon: FileText },
  { title: 'Release Notes', desc: 'Latest updates and changelogs', icon: ChevronRight },
  { title: 'Community Forum', desc: 'Ask questions & share tips', icon: MessageSquare },
  { title: 'Status Page', desc: 'System uptime and incidents', icon: ExternalLink },
];

const allCategories = [
  { icon: Zap, label: 'Getting Started' },
  { icon: MessageSquare, label: 'Social Media' },
  { icon: Target, label: 'Ads Manager' },
  { icon: Headphones, label: 'CRM' },
  { icon: Mail, label: 'Email Marketing' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Search, label: 'SEO' },
  { icon: FileText, label: 'API Docs' },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [chatMessage, setChatMessage] = useState('');

  const filteredArticles = popularArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVideos = activeCategory
    ? videos.filter((v) => v.category === activeCategory)
    : videos;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a0e1a 0%, #111827 50%, #0f172a 100%)', padding: '24px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: '16px',
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 24px rgba(37,99,235,0.4)',
            }}>
              <HelpCircle size={28} color="#fff" />
            </div>
            <div style={{ textAlign: 'left' }}>
              <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>
                Help Center
              </h1>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>
                Education Gateway Knowledge Base
              </p>
            </div>
          </div>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '0 auto 32px' }}>
            Find guides, tutorials, and answers to help you make the most of your marketing automation platform.
          </p>

          {/* Search Bar */}
          <div style={{ maxWidth: '640px', margin: '0 auto', position: 'relative' }}>
            <Search
              size={20}
              style={{
                position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)',
                color: 'rgba(255,255,255,0.4)', pointerEvents: 'none',
              }}
            />
            <input
              className="input-glass"
              type="text"
              placeholder="Search articles, guides, and tutorials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%', padding: '16px 20px 16px 52px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px', color: '#fff', fontSize: '16px',
                outline: 'none', boxSizing: 'border-box',
                backdropFilter: 'blur(12px)',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'rgba(37,99,235,0.5)';
                e.target.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
        </div>

        {/* Category Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px', marginBottom: '48px' }}>
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.label;
            return (
              <GlassCard
                key={cat.label}
                hover
                style={{
                  cursor: 'pointer', textAlign: 'center', padding: '20px 12px',
                  background: isActive
                    ? `linear-gradient(135deg, ${cat.color}22, ${cat.color}11)`
                    : 'rgba(255,255,255,0.04)',
                  border: isActive
                    ? `1px solid ${cat.color}55`
                    : '1px solid rgba(255,255,255,0.08)',
                  transition: 'all 0.2s',
                }}
                onClick={() => setActiveCategory(isActive ? null : cat.label)}
              >
                <div style={{
                  width: '48px', height: '48px', borderRadius: '12px',
                  background: `${cat.color}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 12px',
                }}>
                  <Icon size={24} style={{ color: cat.color }} />
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>{cat.label}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{cat.articles} articles</div>
              </GlassCard>
            );
          })}
        </div>

        {/* Popular Articles */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Book size={20} style={{ color: '#2563EB' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Popular Articles</h2>
          </div>
          <GlassCard style={{ padding: 0, overflow: 'hidden' }}>
            {filteredArticles.map((article, i) => (
              <div
                key={i}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '16px 24px',
                  borderBottom: i < filteredArticles.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    background: 'rgba(37,99,235,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <FileText size={14} style={{ color: '#2563EB' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: '#fff' }}>{article.title}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                      {article.category} · {article.views} views
                    </div>
                  </div>
                </div>
                <ChevronRight size={16} style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
              </div>
            ))}
            {filteredArticles.length === 0 && (
              <div style={{ padding: '40px', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
                No articles found matching "{searchQuery}"
              </div>
            )}
          </GlassCard>
        </div>

        {/* FAQ Section */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <HelpCircle size={20} style={{ color: '#7C3AED' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {faqData.map((faq, i) => {
              const isOpen = activeFAQ === i;
              return (
                <GlassCard
                  key={i}
                  hover={false}
                  style={{
                    padding: 0, cursor: 'pointer',
                    background: isOpen ? 'rgba(124,58,237,0.08)' : 'rgba(255,255,255,0.04)',
                    border: isOpen ? '1px solid rgba(124,58,237,0.3)' : '1px solid rgba(255,255,255,0.06)',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => setActiveFAQ(isOpen ? null : i)}
                >
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px 20px',
                  }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#fff', flex: 1, paddingRight: '16px' }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      style={{
                        color: 'rgba(255,255,255,0.4)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                        transition: 'transform 0.2s',
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  {isOpen && (
                    <div style={{
                      padding: '0 20px 16px',
                      fontSize: '13px', lineHeight: '1.7',
                      color: 'rgba(255,255,255,0.6)',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      paddingTop: '14px',
                    }}>
                      {faq.a}
                    </div>
                  )}
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Video Tutorials */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Video size={20} style={{ color: '#EC4899' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Video Tutorials</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {filteredVideos.map((video, i) => (
              <GlassCard
                key={i}
                hover
                style={{
                  cursor: 'pointer', padding: 0, overflow: 'hidden',
                  transition: 'all 0.2s',
                }}
                onClick={() => setSelectedVideo(selectedVideo === i ? null : i)}
              >
                <div style={{
                  height: '140px',
                  background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(124,58,237,0.15))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                }}>
                  <span style={{ fontSize: '40px' }}>{video.thumbnail}</span>
                  <div style={{
                    position: 'absolute', top: '12px', right: '12px',
                    background: 'rgba(0,0,0,0.6)', borderRadius: '6px',
                    padding: '4px 8px', fontSize: '11px', color: '#fff',
                    backdropFilter: 'blur(8px)',
                  }}>
                    {video.duration}
                  </div>
                  <div style={{
                    position: 'absolute', inset: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: selectedVideo === i ? 'rgba(0,0,0,0.3)' : 'transparent',
                    transition: 'background 0.2s',
                  }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.15)',
                      backdropFilter: 'blur(8px)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}>
                      <Play size={20} color="#fff" style={{ marginLeft: '2px' }} />
                    </div>
                  </div>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <div style={{
                    display: 'inline-block', fontSize: '10px', fontWeight: 600,
                    color: '#EC4899', background: 'rgba(236,72,153,0.1)',
                    padding: '2px 8px', borderRadius: '4px', marginBottom: '8px',
                    textTransform: 'uppercase', letterSpacing: '0.5px',
                  }}>
                    {video.category}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{video.title}</div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Documentation Links */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <FileText size={20} style={{ color: '#06B6D4' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Documentation</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
            {docLinks.map((doc, i) => {
              const Icon = doc.icon;
              return (
                <GlassCard
                  key={i}
                  hover
                  style={{
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px', padding: '16px',
                  }}
                >
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: 'rgba(6,182,212,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Icon size={18} style={{ color: '#06B6D4' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>{doc.title}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{doc.desc}</div>
                  </div>
                  <ExternalLink size={14} style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0 }} />
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Contact Support */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Headphones size={20} style={{ color: '#F59E0B' }} />
            <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: 0 }}>Contact Support</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
            {/* Live Chat */}
            <GlassCard hover style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                padding: '24px', background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(34,197,94,0.02))',
                borderTop: '2px solid #22C55E',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'rgba(34,197,94,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px',
                }}>
                  <MessageSquare size={22} style={{ color: '#22C55E' }} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: '0 0 6px' }}>Live Chat</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '0 0 16px', lineHeight: '1.5' }}>
                  Chat with our support team in real-time. Average response time under 2 minutes.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E' }} />
                  <span style={{ fontSize: '12px', color: '#22C55E', fontWeight: 500 }}>Online now</span>
                </div>
                <button
                  className="btn-primary"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  Start Chat
                </button>
              </div>
            </GlassCard>

            {/* Email Support */}
            <GlassCard hover style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                padding: '24px', background: 'linear-gradient(135deg, rgba(37,99,235,0.08), rgba(37,99,235,0.02))',
                borderTop: '2px solid #2563EB',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'rgba(37,99,235,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px',
                }}>
                  <Mail size={22} style={{ color: '#2563EB' }} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: '0 0 6px' }}>Email Support</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '0 0 16px', lineHeight: '1.5' }}>
                  Send us a detailed message and get a response within 4 hours during business hours.
                </p>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>
                  support@educationgateway.io
                </div>
                <button
                  className="btn-secondary"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  Send Email
                </button>
              </div>
            </GlassCard>

            {/* Phone Support */}
            <GlassCard hover style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                padding: '24px', background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(245,158,11,0.02))',
                borderTop: '2px solid #F59E0B',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'rgba(245,158,11,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px',
                }}>
                  <Phone size={22} style={{ color: '#F59E0B' }} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: '0 0 6px' }}>Phone Support</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '0 0 16px', lineHeight: '1.5' }}>
                  Speak directly with a specialist. Available Mon-Fri, 9AM-6PM IST.
                </p>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>
                  +91 80-4567-8900
                </div>
                <button
                  className="btn-secondary"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  Call Now
                </button>
              </div>
            </GlassCard>

            {/* Book a Call */}
            <GlassCard hover style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{
                padding: '24px', background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(124,58,237,0.02))',
                borderTop: '2px solid #7C3AED',
              }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'rgba(124,58,237,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px',
                }}>
                  <Headphones size={22} style={{ color: '#7C3AED' }} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: '0 0 6px' }}>Book a Call</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: '0 0 16px', lineHeight: '1.5' }}>
                  Schedule a 1-on-1 session with our onboarding or technical team.
                </p>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '16px' }}>
                  30-minute consultation slots available
                </div>
                <button
                  className="btn-primary"
                  style={{
                    width: '100%', padding: '10px', borderRadius: '10px',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                    background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
                  }}
                >
                  Schedule Meeting
                </button>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Quick Message Box */}
        <GlassCard style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Mail size={18} style={{ color: '#EC4899' }} />
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', margin: 0 }}>Quick Message</h3>
          </div>
          <textarea
            className="input-glass"
            placeholder="Describe your issue or question in detail..."
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            rows={4}
            style={{
              width: '100%', padding: '14px 16px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px', color: '#fff', fontSize: '14px',
              outline: 'none', resize: 'vertical', fontFamily: 'inherit',
              lineHeight: '1.5', boxSizing: 'border-box',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '12px' }}>
            <button
              className="btn-primary"
              style={{
                padding: '10px 24px', borderRadius: '10px',
                fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}
            >
              <Mail size={14} />
              Submit Ticket
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
