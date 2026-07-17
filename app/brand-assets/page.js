'use client';

import { useState } from 'react';
import { Palette, Type, Image, Download, Upload, Plus, Edit3, Trash2, Eye, Copy, Shield } from 'lucide-react';
import GlassCard from '../../components/GlassCard';

const defaultBrandKit = {
  name: 'Education Gateway',
  colors: {
    primary: { hex: '#2563EB', name: 'Electric Blue', usage: 'Headlines, CTAs, primary accents' },
    secondary: { hex: '#7C3AED', name: 'Royal Purple', usage: 'Subheadings, secondary buttons, highlights' },
    accent: { hex: '#06B6D4', name: 'Cyber Teal', usage: 'Links, icons, interactive elements' },
    neutral: { hex: '#1E293B', name: 'Slate Dark', usage: 'Body text, borders, dividers' },
    success: { hex: '#10B981', name: 'Emerald', usage: 'Success states, positive indicators' },
    warning: { hex: '#F59E0B', name: 'Amber', usage: 'Caution states, attention callouts' },
    background: { hex: '#0F172A', name: 'Deep Navy', usage: 'Primary background' },
    surface: { hex: '#1E293B', name: 'Surface Slate', usage: 'Card backgrounds, panels' },
  },
  fonts: {
    headers: { family: 'Inter', weights: ['600', '700', '800'], fallback: 'system-ui' },
    body: { family: 'Inter', weights: ['400', '500'], fallback: 'system-ui' },
    mono: { family: 'JetBrains Mono', weights: ['400', '500'], fallback: 'monospace' },
  },
  logo: {
    primary: '/logos/edu-gateway-primary.svg',
    white: '/logos/edu-gateway-white.svg',
    dark: '/logos/edu-gateway-dark.svg',
    icon: '/logos/edu-gateway-icon.svg',
  },
};

const defaultGuidelines = {
  dos: [
    'Use Electric Blue as the primary CTA color for all conversion points',
    'Maintain minimum 4.5:1 contrast ratio for all text on colored backgrounds',
    'Use the defined typography scale consistently across all platforms',
    'Include the Education Gateway wordmark with adequate padding (24px minimum)',
    'Use glassmorphism cards with 8% white overlay for data presentation',
    'Apply consistent 8px spacing grid for all layout compositions',
  ],
  donts: [
    'Never stretch or distort the logo below 120px width',
    'Do not use colors outside the approved palette for brand materials',
    'Avoid using decorative fonts for body text or data labels',
    'Never place the logo on busy or low-contrast backgrounds',
    'Do not alter the logo proportions or rearrange elements',
    'Avoid more than 3 font sizes per screen or document',
  ],
};

const defaultPalettes = [
  {
    id: 1,
    name: 'Primary Brand',
    colors: ['#2563EB', '#7C3AED', '#06B6D4', '#1E293B', '#0F172A'],
    usage: 'Core brand identity — website, dashboard, marketing',
  },
  {
    id: 2,
    name: 'Campaign Launch',
    colors: ['#F59E0B', '#EF4444', '#2563EB', '#FFFFFF', '#0F172A'],
    usage: 'High-energy promotional campaigns and social ads',
  },
  {
    id: 3,
    name: 'Analytics Dashboard',
    colors: ['#10B981', '#06B6D4', '#8B5CF6', '#1E293B', '#0F172A'],
    usage: 'Data visualization, charts, performance metrics',
  },
  {
    id: 4,
    name: 'Student Portal',
    colors: ['#60A5FA', '#A78BFA', '#34D399', '#F8FAFC', '#1E293B'],
    usage: 'Light, welcoming palette for student-facing interfaces',
  },
  {
    id: 5,
    name: 'Enterprise Dark',
    colors: ['#2563EB', '#3B82F6', '#60A5FA', '#0F172A', '#020617'],
    usage: 'Executive reports, investor decks, premium UI',
  },
];

const defaultLogos = [
  { id: 1, name: 'Primary Mark', variant: 'Full color', format: 'SVG', size: '12 KB', date: '2025-12-01' },
  { id: 2, name: 'White Reversed', variant: 'White', format: 'SVG', size: '11 KB', date: '2025-12-01' },
  { id: 3, name: 'Dark Variant', variant: 'Dark', format: 'SVG', size: '12 KB', date: '2025-12-01' },
  { id: 4, name: 'Icon Only', variant: 'Icon', format: 'SVG', size: '4 KB', date: '2025-12-01' },
  { id: 5, name: 'Primary Mark', variant: 'Full color', format: 'PNG', size: '84 KB', date: '2025-12-01' },
  { id: 6, name: 'White Reversed', variant: 'White', format: 'PNG', size: '72 KB', date: '2025-12-01' },
  { id: 7, name: 'Icon Only', variant: 'Icon', format: 'PNG', size: '18 KB', date: '2025-12-01' },
  { id: 8, name: 'Favicon Pack', variant: 'Multi-size', format: 'ICO', size: '15 KB', date: '2025-12-15' },
];

const defaultTypography = [
  {
    id: 1,
    name: 'Display',
    family: 'Inter',
    weight: '800',
    size: '48px / 3rem',
    lineHeight: '1.1',
    tracking: '-0.02em',
    usage: 'Hero sections, landing page headlines',
  },
  {
    id: 2,
    name: 'Heading 1',
    family: 'Inter',
    weight: '700',
    size: '36px / 2.25rem',
    lineHeight: '1.2',
    tracking: '-0.01em',
    usage: 'Page titles, section headers',
  },
  {
    id: 3,
    name: 'Heading 2',
    family: 'Inter',
    weight: '700',
    size: '28px / 1.75rem',
    lineHeight: '1.3',
    tracking: '-0.01em',
    usage: 'Card titles, subsection headers',
  },
  {
    id: 4,
    name: 'Heading 3',
    family: 'Inter',
    weight: '600',
    size: '22px / 1.375rem',
    lineHeight: '1.4',
    tracking: '0',
    usage: 'Group headers, form labels',
  },
  {
    id: 5,
    name: 'Body Large',
    family: 'Inter',
    weight: '400',
    size: '18px / 1.125rem',
    lineHeight: '1.6',
    tracking: '0',
    usage: 'Lead paragraphs, descriptions',
  },
  {
    id: 6,
    name: 'Body',
    family: 'Inter',
    weight: '400',
    size: '16px / 1rem',
    lineHeight: '1.6',
    tracking: '0',
    usage: 'Default body text, forms, UI',
  },
  {
    id: 7,
    name: 'Caption',
    family: 'Inter',
    weight: '500',
    size: '13px / 0.8125rem',
    lineHeight: '1.4',
    tracking: '0.01em',
    usage: 'Labels, metadata, timestamps',
  },
  {
    id: 8,
    name: 'Code',
    family: 'JetBrains Mono',
    weight: '400',
    size: '14px / 0.875rem',
    lineHeight: '1.6',
    tracking: '0',
    usage: 'Code blocks, API keys, technical data',
  },
];

const defaultTemplates = [
  { id: 1, name: 'Social Media Post', platform: 'Instagram / Facebook', dimensions: '1080 x 1080', lastModified: '2026-01-10' },
  { id: 2, name: 'Story Template', platform: 'Instagram / TikTok', dimensions: '1080 x 1920', lastModified: '2026-01-08' },
  { id: 3, name: 'Email Header', platform: 'Mailchimp / SendGrid', dimensions: '600 x 200', lastModified: '2025-12-20' },
  { id: 4, name: 'Ad Banner', platform: 'Google Display Network', dimensions: '300 x 250', lastModified: '2025-12-18' },
  { id: 5, name: 'LinkedIn Article', platform: 'LinkedIn', dimensions: '1200 x 627', lastModified: '2025-12-15' },
  { id: 6, name: 'Presentation Cover', platform: 'Google Slides / PPT', dimensions: '1920 x 1080', lastModified: '2025-12-12' },
];

export default function BrandAssetsPage() {
  const [activeTab, setActiveTab] = useState('kit');
  const [brandKit, setBrandKit] = useState(defaultBrandKit);
  const [copiedColor, setCopiedColor] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [palettes, setPalettes] = useState(defaultPalettes);
  const [newPaletteName, setNewPaletteName] = useState('');
  const [showNewPalette, setShowNewPalette] = useState(false);
  const [selectedPaletteColor, setSelectedPaletteColor] = useState('#2563EB');
  const [paletteColors, setPaletteColors] = useState([]);
  const [showGuidelines, setShowGuidelines] = useState(true);
  const [editingFont, setEditingFont] = useState(null);

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(label);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const handleAddPaletteColor = () => {
    if (paletteColors.length < 8) {
      setPaletteColors([...paletteColors, selectedPaletteColor]);
    }
  };

  const handleRemovePaletteColor = (index) => {
    setPaletteColors(paletteColors.filter((_, i) => i !== index));
  };

  const handleCreatePalette = () => {
    if (newPaletteName && paletteColors.length > 0) {
      const newPalette = {
        id: Date.now(),
        name: newPaletteName,
        colors: paletteColors,
        usage: 'Custom palette',
      };
      setPalettes([...palettes, newPalette]);
      setNewPaletteName('');
      setPaletteColors([]);
      setShowNewPalette(false);
    }
  };

  const tabs = [
    { id: 'kit', label: 'Brand Kit', icon: Palette },
    { id: 'guidelines', label: 'Guidelines', icon: Shield },
    { id: 'logos', label: 'Logo Library', icon: Image },
    { id: 'palettes', label: 'Color Palettes', icon: Palette },
    { id: 'typography', label: 'Typography', icon: Type },
    { id: 'templates', label: 'Templates', icon: Download },
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
          Brand Assets
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
          Manage your brand identity — colors, typography, logos, and templates for Education Gateway.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                fontSize: '13px',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'kit' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <GlassCard>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Brand Colors
              </h2>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                Core color palette for all brand touchpoints
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {Object.entries(brandKit.colors).map(([key, color]) => (
                <div
                  key={key}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '6px',
                        backgroundColor: color.hex,
                        border: '1px solid rgba(255,255,255,0.1)',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: '#FFFFFF' }}>
                        {color.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'capitalize' }}>
                        {key}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <code style={{ fontSize: '12px', color: color.hex, fontFamily: 'JetBrains Mono' }}>
                      {color.hex}
                    </code>
                    <button
                      onClick={() => copyToClipboard(color.hex, key)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: copiedColor === key ? '#10B981' : 'rgba(255,255,255,0.4)',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '11px',
                        transition: 'color 0.2s',
                      }}
                    >
                      <Copy size={12} />
                      {copiedColor === key ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', marginTop: '4px' }}>
                    {color.usage}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <GlassCard>
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                  Typography
                </h2>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                  Font families and weight assignments
                </p>
              </div>
              {Object.entries(brandKit.fonts).map(([role, font]) => (
                <div
                  key={role}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.03)',
                    marginBottom: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {role}
                    </span>
                    <button
                      onClick={() => setEditingFont(editingFont === role ? null : role)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'rgba(255,255,255,0.4)',
                        cursor: 'pointer',
                        padding: '2px',
                      }}
                    >
                      <Edit3 size={12} />
                    </button>
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: font.weights[font.weights.length - 1], color: '#FFFFFF', fontFamily: font.family }}>
                    {font.family}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                    {font.weights.map((w) => (
                      <span
                        key={w}
                        style={{
                          fontSize: '10px',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          background: 'rgba(255,255,255,0.06)',
                          color: 'rgba(255,255,255,0.5)',
                          fontFamily: font.family,
                          fontWeight: w,
                        }}
                      >
                        {w}
                      </span>
                    ))}
                    <span style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '4px', background: 'rgba(37,99,235,0.15)', color: '#60A5FA' }}>
                      {font.fallback}
                    </span>
                  </div>
                </div>
              ))}
            </GlassCard>

            <GlassCard>
              <div style={{ marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                  Logo Variants
                </h2>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                  Approved logo marks and their usage contexts
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {Object.entries(brandKit.logo).map(([variant, path]) => (
                  <div
                    key={variant}
                    style={{
                      padding: '16px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      background: variant === 'white' || variant === 'icon' ? 'rgba(30,41,59,0.8)' : 'rgba(255,255,255,0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '48px',
                        borderRadius: '6px',
                        background: variant === 'white' ? 'rgba(255,255,255,0.06)' : 'rgba(37,99,235,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.3)',
                      }}
                    >
                      {variant === 'icon' ? 'EG' : 'Education Gateway'}
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', textTransform: 'capitalize' }}>
                      {variant}
                    </span>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        className="btn-secondary"
                        style={{ fontSize: '10px', padding: '3px 8px', borderRadius: '4px' }}
                      >
                        <Download size={10} /> SVG
                      </button>
                      <button
                        className="btn-secondary"
                        style={{ fontSize: '10px', padding: '3px 8px', borderRadius: '4px' }}
                      >
                        <Download size={10} /> PNG
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {activeTab === 'guidelines' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#10B981', marginBottom: '4px' }}>
                  Brand Do&apos;s
                </h2>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                  Follow these guidelines for consistent brand representation
                </p>
              </div>
            </div>
            {defaultGuidelines.dos.map((item, index) => (
              <div
                key={index}
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(16,185,129,0.12)',
                  background: 'rgba(16,185,129,0.04)',
                  marginBottom: '8px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ color: '#10B981', fontSize: '14px', fontWeight: '700', flexShrink: 0, marginTop: '1px' }}>
                  ✓
                </span>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', lineHeight: '1.5' }}>
                  {item}
                </span>
              </div>
            ))}
          </GlassCard>

          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#EF4444', marginBottom: '4px' }}>
                  Brand Don&apos;ts
                </h2>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                  Violations that damage brand consistency and recognition
                </p>
              </div>
            </div>
            {defaultGuidelines.donts.map((item, index) => (
              <div
                key={index}
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(239,68,68,0.12)',
                  background: 'rgba(239,68,68,0.04)',
                  marginBottom: '8px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start',
                }}
              >
                <span style={{ color: '#EF4444', fontSize: '14px', fontWeight: '700', flexShrink: 0, marginTop: '1px' }}>
                  ✕
                </span>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', lineHeight: '1.5' }}>
                  {item}
                </span>
              </div>
            ))}
          </GlassCard>

          <GlassCard>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Color Usage Rules
              </h2>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                Approved color combinations and contrast requirements
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
              {[
                {
                  title: 'Primary on Dark',
                  description: 'Use Electric Blue text or elements on Deep Navy backgrounds for maximum visibility.',
                  fg: '#2563EB',
                  bg: '#0F172A',
                  ratio: '8.6:1',
                  pass: 'AAA',
                },
                {
                  title: 'White on Electric Blue',
                  description: 'White text on blue CTAs and buttons — always ensure sufficient padding.',
                  fg: '#FFFFFF',
                  bg: '#2563EB',
                  ratio: '5.2:1',
                  pass: 'AA',
                },
                {
                  title: 'Secondary on Surface',
                  description: 'Royal Purple for headings on card backgrounds and panel surfaces.',
                  fg: '#7C3AED',
                  bg: '#1E293B',
                  ratio: '4.8:1',
                  pass: 'AA',
                },
                {
                  title: 'Accent as Highlight',
                  description: 'Cyber Teal for links, badges, and interactive indicators only.',
                  fg: '#06B6D4',
                  bg: '#0F172A',
                  ratio: '9.1:1',
                  pass: 'AAA',
                },
              ].map((rule, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: rule.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: rule.fg }} />
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#FFFFFF' }}>{rule.title}</span>
                    <span style={{
                      fontSize: '10px',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: rule.pass === 'AAA' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
                      color: rule.pass === 'AAA' ? '#10B981' : '#F59E0B',
                      fontWeight: '600',
                      marginLeft: 'auto',
                    }}>
                      {rule.pass} ({rule.ratio})
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>{rule.description}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Typography Scale
              </h2>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                Consistent sizing and spacing for all text elements
              </p>
            </div>
            {defaultTypography.slice(0, 6).map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255,255,255,0.06)',
                  background: 'rgba(255,255,255,0.02)',
                  marginBottom: '6px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '2px' }}>
                  <span style={{ fontSize: item.size.split('/')[0], fontWeight: item.weight, color: '#FFFFFF', fontFamily: item.family }}>
                    {item.name}
                  </span>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono' }}>
                    {item.size} · {item.lineHeight}
                  </span>
                </div>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>{item.usage}</p>
              </div>
            ))}
          </GlassCard>
        </div>
      )}

      {activeTab === 'logos' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Logo Library
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                All approved logo variants and formats for Education Gateway
              </p>
            </div>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 18px',
                fontSize: '13px',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              <Upload size={14} />
              Upload Logo
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {defaultLogos.map((logo) => (
              <GlassCard key={logo.id}>
                <div
                  style={{
                    width: '100%',
                    height: '100px',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter', fontWeight: '600' }}>
                    {logo.variant === 'Icon' ? 'EG' : 'Education Gateway'}
                  </div>
                </div>
                <div style={{ marginBottom: '8px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#FFFFFF' }}>{logo.name}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{logo.variant}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: '10px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    background: 'rgba(37,99,235,0.12)',
                    color: '#60A5FA',
                    fontWeight: '600',
                  }}>
                    {logo.format}
                  </span>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>{logo.size}</span>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>{logo.date}</span>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '11px', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                  >
                    <Eye size={11} /> Preview
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '11px', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                  >
                    <Download size={11} /> Download
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ fontSize: '11px', padding: '6px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'palettes' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Color Palettes
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                Curated color collections for specific use cases and campaigns
              </p>
            </div>
            <button
              onClick={() => setShowNewPalette(!showNewPalette)}
              className="btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 18px',
                fontSize: '13px',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              <Plus size={14} />
              New Palette
            </button>
          </div>

          {showNewPalette && (
            <GlassCard style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>
                Create New Palette
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '6px' }}>
                    Palette Name
                  </label>
                  <input
                    className="input-glass"
                    value={newPaletteName}
                    onChange={(e) => setNewPaletteName(e.target.value)}
                    placeholder="e.g. Summer Campaign 2026"
                    style={{ width: '100%', padding: '10px 12px', fontSize: '13px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#FFFFFF', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '6px' }}>
                    Add Color
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="color"
                      value={selectedPaletteColor}
                      onChange={(e) => setSelectedPaletteColor(e.target.value)}
                      style={{ width: '42px', height: '38px', border: 'none', borderRadius: '6px', cursor: 'pointer', background: 'none' }}
                    />
                    <input
                      className="input-glass"
                      value={selectedPaletteColor}
                      onChange={(e) => setSelectedPaletteColor(e.target.value)}
                      style={{ flex: 1, padding: '10px 12px', fontSize: '13px', fontFamily: 'JetBrains Mono', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#FFFFFF', outline: 'none' }}
                    />
                    <button
                      onClick={handleAddPaletteColor}
                      className="btn-primary"
                      style={{ padding: '10px 14px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
              {paletteColors.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '8px' }}>
                    Preview ({paletteColors.length}/8 colors)
                  </label>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {paletteColors.map((color, index) => (
                      <div
                        key={index}
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '8px',
                          backgroundColor: color,
                          border: '2px solid rgba(255,255,255,0.1)',
                          cursor: 'pointer',
                          position: 'relative',
                        }}
                        onClick={() => handleRemovePaletteColor(index)}
                        title={`${color} — click to remove`}
                      >
                        <span style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'rgba(255,255,255,0.7)',
                          fontSize: '14px',
                          opacity: 0,
                          transition: 'opacity 0.15s',
                        }}>
                          <Trash2 size={12} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => { setShowNewPalette(false); setPaletteColors([]); setNewPaletteName(''); }}
                  className="btn-secondary"
                  style={{ padding: '8px 16px', fontSize: '12px', fontWeight: '600', borderRadius: '6px', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePalette}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '12px', fontWeight: '600', borderRadius: '6px', cursor: 'pointer' }}
                >
                  Create Palette
                </button>
              </div>
            </GlassCard>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {palettes.map((palette) => (
              <GlassCard key={palette.id}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF' }}>{palette.name}</h3>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '4px' }}>
                      <Edit3 size={13} />
                    </button>
                    <button style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '4px' }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '12px', height: '40px', borderRadius: '8px', overflow: 'hidden' }}>
                  {palette.colors.map((color, i) => (
                    <div
                      key={i}
                      style={{ flex: 1, backgroundColor: color, cursor: 'pointer', position: 'relative' }}
                      onClick={() => copyToClipboard(color, `${palette.id}-${i}`)}
                      title={`${color} — click to copy`}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '10px', flexWrap: 'wrap' }}>
                  {palette.colors.map((color, i) => (
                    <span
                      key={i}
                      onClick={() => copyToClipboard(color, `${palette.id}-${i}`)}
                      style={{
                        fontSize: '10px',
                        fontFamily: 'JetBrains Mono',
                        color: copiedColor === `${palette.id}-${i}` ? '#10B981' : 'rgba(255,255,255,0.4)',
                        cursor: 'pointer',
                        padding: '2px 4px',
                        borderRadius: '3px',
                        background: 'rgba(255,255,255,0.03)',
                        transition: 'color 0.15s',
                      }}
                    >
                      {copiedColor === `${palette.id}-${i}` ? '✓ copied' : color}
                    </span>
                  ))}
                </div>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', margin: 0 }}>{palette.usage}</p>
                <button
                  className="btn-secondary"
                  style={{
                    width: '100%',
                    marginTop: '12px',
                    padding: '7px',
                    fontSize: '11px',
                    fontWeight: '600',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                  }}
                >
                  <Download size={11} /> Export Palette
                </button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'typography' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Typography System
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                Font pairings, sizing scale, and spacing guidelines for Education Gateway
              </p>
            </div>
            <button
              className="btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 18px',
                fontSize: '13px',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              <Plus size={14} />
              Add Font
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <GlassCard>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>
                Font Pairings
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  {
                    name: 'Primary Pairing',
                    heading: 'Inter',
                    body: 'Inter',
                    mono: 'JetBrains Mono',
                    description: 'Clean, modern sans-serif stack. Single-family approach for maximum consistency.',
                    recommended: true,
                  },
                  {
                    name: 'Alternative Pairing',
                    heading: 'Plus Jakarta Sans',
                    body: 'Inter',
                    mono: 'JetBrains Mono',
                    description: 'Warmer heading personality with a neutral body font. Good for editorial content.',
                    recommended: false,
                  },
                  {
                    name: 'Technical Pairing',
                    heading: 'Space Grotesk',
                    body: 'IBM Plex Sans',
                    mono: 'JetBrains Mono',
                    description: 'Geometric headings with technical body text. Suited for data-heavy dashboards.',
                    recommended: false,
                  },
                  {
                    name: 'Display Pairing',
                    heading: 'Cabinet Grotesque',
                    body: 'Satoshi',
                    mono: 'JetBrains Mono',
                    description: 'Bold display type for marketing pages. High visual impact for campaigns.',
                    recommended: false,
                  },
                ].map((pairing, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '14px',
                      borderRadius: '8px',
                      border: pairing.recommended ? '1px solid rgba(37,99,235,0.3)' : '1px solid rgba(255,255,255,0.06)',
                      background: pairing.recommended ? 'rgba(37,99,235,0.06)' : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: pairing.recommended ? '#60A5FA' : 'rgba(255,255,255,0.6)' }}>
                        {pairing.name}
                      </span>
                      {pairing.recommended && (
                        <span style={{ fontSize: '9px', padding: '2px 6px', borderRadius: '4px', background: 'rgba(37,99,235,0.2)', color: '#60A5FA', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Active
                        </span>
                      )}
                    </div>
                    <div style={{ marginBottom: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: '#FFFFFF', fontFamily: pairing.heading }}>
                        Aa
                      </div>
                      <div style={{ fontSize: '13px', color: '#FFFFFF', fontFamily: pairing.body }}>
                        The quick brown fox jumps over the lazy dog
                      </div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontFamily: pairing.mono }}>
                        {'{ code: "value" }'}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '10px', padding: '2px 6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}>
                        {pairing.heading}
                      </span>
                      <span style={{ fontSize: '10px', padding: '2px 6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}>
                        {pairing.body}
                      </span>
                      <span style={{ fontSize: '10px', padding: '2px 6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}>
                        {pairing.mono}
                      </span>
                    </div>
                    <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', margin: 0, lineHeight: '1.5' }}>
                      {pairing.description}
                    </p>
                    <button
                      className="btn-secondary"
                      style={{
                        width: '100%',
                        marginTop: '10px',
                        padding: '6px',
                        fontSize: '11px',
                        fontWeight: '600',
                        borderRadius: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      {pairing.recommended ? 'Edit Pairing' : 'Activate Pairing'}
                    </button>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>
                Type Scale
              </h3>
              {defaultTypography.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.06)',
                    background: 'rgba(255,255,255,0.02)',
                    marginBottom: '8px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{
                      fontSize: item.size.split('/')[0],
                      fontWeight: item.weight,
                      color: '#FFFFFF',
                      fontFamily: item.family,
                      lineHeight: item.lineHeight,
                    }}>
                      {item.name}
                    </span>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontFamily: 'JetBrains Mono' }}>
                        {item.size}
                      </span>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)' }}>·</span>
                      <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', fontFamily: 'JetBrains Mono' }}>
                        {item.tracking}
                      </span>
                    </div>
                  </div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>{item.usage}</div>
                </div>
              ))}
            </GlassCard>
          </div>
        </div>
      )}

      {activeTab === 'templates' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                Brand Templates
              </h2>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                Pre-configured templates for consistent brand output across all platforms
              </p>
            </div>
            <button
              className="btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 18px',
                fontSize: '13px',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              <Plus size={14} />
              New Template
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {defaultTemplates.map((template) => (
              <GlassCard key={template.id}>
                <div
                  style={{
                    width: '100%',
                    height: '140px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, rgba(37,99,235,0.1) 0%, rgba(124,58,237,0.08) 100%)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '14px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}>
                    <Image size={24} style={{ color: 'rgba(255,255,255,0.15)' }} />
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)', fontWeight: '600' }}>
                      {template.dimensions}
                    </span>
                  </div>
                </div>
                <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF', marginBottom: '4px' }}>
                  {template.name}
                </h3>
                <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>
                  {template.platform}
                </p>
                <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)', marginBottom: '12px' }}>
                  Last modified: {template.lastModified}
                </p>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '11px', padding: '7px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                  >
                    <Eye size={11} /> Preview
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '11px', padding: '7px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                  >
                    <Download size={11} /> Export
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ fontSize: '11px', padding: '7px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Edit3 size={11} />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {showUploadModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
          onClick={() => setShowUploadModal(false)}
        >
          <GlassCard
            onClick={(e) => e.stopPropagation()}
            style={{ width: '480px', maxWidth: '90vw' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF' }}>Upload Logo Asset</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '18px' }}
              >
                ×
              </button>
            </div>
            <div
              style={{
                border: '2px dashed rgba(255,255,255,0.15)',
                borderRadius: '12px',
                padding: '40px 24px',
                textAlign: 'center',
                cursor: 'pointer',
                marginBottom: '16px',
                transition: 'border-color 0.2s',
              }}
            >
              <Upload size={32} style={{ color: 'rgba(255,255,255,0.25)', marginBottom: '12px' }} />
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>
                Drag and drop your logo file here
              </p>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)' }}>
                Supports SVG, PNG, JPG — Max 5MB per file
              </p>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: '6px' }}>
                Variant
              </label>
              <select
                className="input-glass"
                style={{ width: '100%', padding: '10px 12px', fontSize: '13px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#FFFFFF', outline: 'none' }}
              >
                <option value="primary">Primary (Full Color)</option>
                <option value="white">White Reversed</option>
                <option value="dark">Dark Variant</option>
                <option value="icon">Icon Only</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowUploadModal(false)}
                className="btn-secondary"
                style={{ padding: '8px 16px', fontSize: '12px', fontWeight: '600', borderRadius: '6px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '12px', fontWeight: '600', borderRadius: '6px', cursor: 'pointer' }}>
                Upload
              </button>
            </div>
          </GlassCard>
        </div>
      )}

      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 20px;
          transition: border-color 0.2s, background 0.2s;
        }
        .glass-card:hover {
          border-color: rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
        }
        .glass-card-static {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 20px;
        }
        .btn-primary {
          background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
          color: #FFFFFF;
          border: none;
          font-weight: 600;
          transition: opacity 0.2s, transform 0.15s;
        }
        .btn-primary:hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }
        .btn-primary:active {
          transform: translateY(0);
        }
        .btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          font-weight: 500;
          transition: background 0.2s, border-color 0.2s;
        }
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.12);
        }
        .input-glass {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
          border-radius: 8px;
          transition: border-color 0.2s, background 0.2s;
        }
        .input-glass:focus {
          border-color: rgba(37, 99, 235, 0.5);
          background: rgba(255, 255, 255, 0.07);
          outline: none;
        }
        .input-glass::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
