'use client';

import { Image, Palette, Layout, Film, Mic, Type, Download, Eye, Plus, Filter, Grid, List, Sparkles, Zap } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import AdminRestrictionModal from '../../components/Modal';
import { useState, useEffect } from 'react';

const ASSET_GRADIENTS = {
  Logo: ['#667eea', '#764ba2'],
  Banner: ['#f093fb', '#f5576c'],
  Thumbnail: ['#4facfe', '#00f2fe'],
  'Social Media Post': ['#43e97b', '#38f9d7'],
  Video: ['#fa709a', '#fee140'],
  Script: ['#a18cd1', '#fbc2eb'],
  Image: ['#ffecd2', '#fcb69f'],
  Podcast: ['#ff9a9e', '#fecfef'],
};

const TYPE_ICONS = {
  Logo: Palette,
  Banner: Layout,
  Thumbnail: Image,
  'Social Media Post': Type,
  Video: Film,
  Script: Type,
  Image: Image,
  Podcast: Mic,
};

const allAssets = [
  { id: 1, name: 'EduGate Primary Logo', type: 'Logo', dimensions: '1200x1200', created: '2026-07-15', downloads: 1284, status: 'Published', description: 'Main brand identity logo with AI circuit motif' },
  { id: 2, name: 'Summer Campaign Banner', type: 'Banner', dimensions: '1920x600', created: '2026-07-14', downloads: 876, status: 'Published', description: 'Wide-format banner for summer learning promotion' },
  { id: 3, name: 'Course Thumbnail - Python', type: 'Thumbnail', dimensions: '1280x720', created: '2026-07-14', downloads: 2341, status: 'Published', description: 'YouTube-ready thumbnail for Python masterclass' },
  { id: 4, name: 'Instagram Post - AI Trends', type: 'Social Media Post', dimensions: '1080x1080', created: '2026-07-13', downloads: 567, status: 'Draft', description: 'Square format social media creative' },
  { id: 5, name: 'Welcome Video Intro', type: 'Video', dimensions: '1920x1080', created: '2026-07-13', downloads: 1203, status: 'Published', description: 'Animated intro sequence for onboarding videos' },
  { id: 6, name: 'Email Newsletter Header', type: 'Banner', dimensions: '600x200', created: '2026-07-12', downloads: 432, status: 'Published', description: 'Consistent header graphic for weekly newsletter' },
  { id: 7, name: 'EduGate Icon Set', type: 'Logo', dimensions: '512x512', created: '2026-07-12', downloads: 3120, status: 'Published', description: 'App icon suite in multiple sizes' },
  { id: 8, name: 'Webinar Promo Banner', type: 'Banner', dimensions: '1200x628', created: '2026-07-11', downloads: 289, status: 'Review', description: 'Facebook event cover for live webinar series' },
  { id: 9, name: 'Course Thumbnail - AI Ethics', type: 'Thumbnail', dimensions: '1280x720', created: '2026-07-11', downloads: 1876, status: 'Published', description: 'Eye-catching thumbnail for ethics in AI course' },
  { id: 10, name: 'Twitter Thread Cover', type: 'Social Media Post', dimensions: '1600x900', created: '2026-07-10', downloads: 345, status: 'Published', description: 'Header image for educational Twitter threads' },
  { id: 11, name: 'Student Testimonial Video', type: 'Video', dimensions: '1080x1920', created: '2026-07-10', downloads: 978, status: 'Published', description: 'Vertical short-form testimonial compilation' },
  { id: 12, name: 'Podcast Cover Art', type: 'Podcast', dimensions: '3000x3000', created: '2026-07-09', downloads: 2145, status: 'Published', description: 'Main cover art for Education Podcast series' },
  { id: 13, name: 'Platform Dashboard UI', type: 'Image', dimensions: '2560x1440', created: '2026-07-09', downloads: 567, status: 'Draft', description: 'High-res screenshot of the analytics dashboard' },
  { id: 14, name: 'CTA Button Graphics', type: 'Image', dimensions: '400x120', created: '2026-07-08', downloads: 4321, status: 'Published', description: 'Set of call-to-action button variants' },
  { id: 15, name: 'Onboarding Script v3', type: 'Script', dimensions: 'Text', created: '2026-07-08', downloads: 89, status: 'Published', description: 'Complete script for user onboarding video series' },
  { id: 16, name: 'LinkedIn Header Banner', type: 'Banner', dimensions: '1584x396', created: '2026-07-07', downloads: 678, status: 'Published', description: 'Professional LinkedIn profile cover image' },
  { id: 17, name: 'Mini Course Logo', type: 'Logo', dimensions: '800x800', created: '2026-07-07', downloads: 1567, status: 'Published', description: 'Sub-brand logo for micro-learning modules' },
  { id: 18, name: 'Course Thumbnail - Data Science', type: 'Thumbnail', dimensions: '1280x720', created: '2026-07-06', downloads: 3210, status: 'Published', description: 'Compelling thumbnail for data science bootcamp' },
  { id: 19, name: 'TikTok Carousel Post', type: 'Social Media Post', dimensions: '1080x1350', created: '2026-07-06', downloads: 456, status: 'Draft', description: 'Multi-slide carousel for educational content' },
  { id: 20, name: 'Animated Explainer', type: 'Video', dimensions: '1920x1080', created: '2026-07-05', downloads: 2345, status: 'Published', description: 'Full motion explainer for platform features' },
  { id: 21, name: 'AI Certification Badge', type: 'Logo', dimensions: '600x600', created: '2026-07-05', downloads: 5678, status: 'Published', description: 'Digital badge for completed certifications' },
  { id: 22, name: 'Holiday Sale Banner', type: 'Banner', dimensions: '1920x800', created: '2026-07-04', downloads: 1234, status: 'Archived', description: 'Seasonal promotional banner for holiday discounts' },
  { id: 23, name: 'Course Thumbnail - Machine Learning', type: 'Thumbnail', dimensions: '1280x720', created: '2026-07-04', downloads: 4567, status: 'Published', description: 'Visually rich thumbnail for ML fundamentals' },
  { id: 24, name: 'Facebook Ad Creative', type: 'Social Media Post', dimensions: '1200x628', created: '2026-07-03', downloads: 789, status: 'Published', description: 'Paid social creative for lead generation campaign' },
  { id: 25, name: 'Webinar Recording Overlay', type: 'Video', dimensions: '1920x1080', created: '2026-07-03', downloads: 345, status: 'Published', description: 'Lower-third and branding overlay template' },
  { id: 26, name: 'Webinar Script - AI in Education', type: 'Script', dimensions: 'Text', created: '2026-07-02', downloads: 56, status: 'Published', description: 'Full teleprompter script for guest speaker session' },
  { id: 27, name: 'Community Badge Set', type: 'Logo', dimensions: '400x400', created: '2026-07-02', downloads: 8901, status: 'Published', description: 'Gamification badges for student achievements' },
  { id: 28, name: 'Course Thumbnail - NLP', type: 'Thumbnail', dimensions: '1280x720', created: '2026-07-01', downloads: 2890, status: 'Published', description: 'Eye-catching thumbnail for NLP deep dive course' },
  { id: 29, name: 'YouTube Channel Art', type: 'Banner', dimensions: '2560x1440', created: '2026-07-01', downloads: 456, status: 'Published', description: 'Channel art for official YouTube presence' },
  { id: 30, name: 'Product Screenshot Grid', type: 'Image', dimensions: '3200x2400', created: '2026-06-30', downloads: 234, status: 'Draft', description: 'Composite image of key platform features' },
  { id: 31, name: 'EduGate Wordmark', type: 'Logo', dimensions: '2000x400', created: '2026-06-30', downloads: 6789, status: 'Published', description: 'Horizontal wordmark for headers and footers' },
  { id: 32, name: 'Pinterest Infographic Pin', type: 'Social Media Post', dimensions: '1000x1500', created: '2026-06-29', downloads: 123, status: 'Published', description: 'Long-form infographic pin about AI learning paths' },
  { id: 33, name: 'Course Thumbnail - Deep Learning', type: 'Thumbnail', dimensions: '1280x720', created: '2026-06-29', downloads: 5432, status: 'Published', description: 'Neural-network themed thumbnail for DL course' },
  { id: 34, name: 'Promo Video - Platform Tour', type: 'Video', dimensions: '1920x1080', created: '2026-06-28', downloads: 3456, status: 'Published', description: 'Complete platform walkthrough promotional video' },
  { id: 35, name: 'Brand Guidelines Cover', type: 'Image', dimensions: '2480x3508', created: '2026-06-28', downloads: 345, status: 'Published', description: 'A4 cover page for brand guidelines document' },
  { id: 36, name: 'Ad Copy - Google Search', type: 'Script', dimensions: 'Text', created: '2026-06-27', downloads: 78, status: 'Published', description: 'Google Ads copy variations for search campaigns' },
  { id: 37, name: 'EduGate Monogram', type: 'Logo', dimensions: '1024x1024', created: '2026-06-27', downloads: 4321, status: 'Published', description: 'Compact monogram for favicons and watermarks' },
  { id: 38, name: 'Course Thumbnail - Computer Vision', type: 'Thumbnail', dimensions: '1280x720', created: '2026-06-26', downloads: 3678, status: 'Review', description: 'Vision-themed thumbnail with image processing visuals' },
  { id: 39, name: 'LinkedIn Carousel Deck', type: 'Social Media Post', dimensions: '1920x1080', created: '2026-06-26', downloads: 567, status: 'Published', description: 'Multi-slide LinkedIn thought leadership carousel' },
  { id: 40, name: 'Feature Highlight Reel', type: 'Video', dimensions: '1080x1920', created: '2026-06-25', downloads: 2109, status: 'Published', description: 'Vertical short-form feature highlight compilation' },
  { id: 41, name: 'App Store Screenshots', type: 'Image', dimensions: '1290x2796', created: '2026-06-25', downloads: 189, status: 'Draft', description: 'iOS App Store screenshot set for marketing' },
  { id: 42, name: 'Whitepaper Cover', type: 'Banner', dimensions: '816x1056', created: '2026-06-24', downloads: 456, status: 'Published', description: 'Cover graphic for AI in Education whitepaper' },
  { id: 43, name: 'Social Media Story Template', type: 'Social Media Post', dimensions: '1080x1920', created: '2026-06-24', downloads: 890, status: 'Published', description: 'Reusable Instagram and Facebook story template' },
  { id: 44, name: 'Onboarding Video Script', type: 'Script', dimensions: 'Text', created: '2026-06-23', downloads: 123, status: 'Published', description: 'Complete narration script for first-time users' },
  { id: 45, name: 'Podcast Episode Thumbnail', type: 'Podcast', dimensions: '3000x3000', created: '2026-06-23', downloads: 1567, status: 'Published', description: 'Per-episode artwork with guest photo overlay' },
];

const styleOptions = ['Modern', 'Minimal', 'Bold', 'Corporate', 'Playful'];

export default function CreativeStudioPage() {
  const [activeTab, setActiveTab] = useState('All Assets');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showAIModal, setShowAIModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsAsset, setDetailsAsset] = useState(null);

  const [genType, setGenType] = useState('Logo');
  const [genDescription, setGenDescription] = useState('');
  const [genStyle, setGenStyle] = useState('Modern');
  const [isGenerating, setIsGenerating] = useState(false);

  const tabs = ['All Assets', 'Images', 'Logos', 'Thumbnails', 'Banners', 'Videos', 'Scripts'];

  const filteredAssets = allAssets.filter((asset) => {
    const matchesTab =
      activeTab === 'All Assets' ||
      (activeTab === 'Images' && ['Image', 'Podcast', 'Social Media Post'].includes(asset.type)) ||
      asset.type === activeTab.replace(/s$/, '');
    const matchesSearch =
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const openDetails = (asset) => {
    setDetailsAsset(asset);
    setShowDetailsModal(true);
  };

  const handleGenerate = () => {
    if (!genDescription.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowAIModal(false);
      setGenDescription('');
    }, 2500);
  };

  const statusColor = (status) => {
    switch (status) {
      case 'Published': return '#43e97b';
      case 'Draft': return '#f5576c';
      case 'Review': return '#f093fb';
      case 'Archived': return '#888';
      default: return '#4facfe';
    }
  };

  return (
    <div className="creative-studio-page">
      <style>{`
        .creative-studio-page {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #0a0a1a 0%, #0d1025 30%, #0f0f2e 60%, #0a0a1a 100%);
          color: #e0e0f0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .cs-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .cs-header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .cs-header-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
        }

        .cs-header h1 {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(135deg, #ffffff, #c0c0e0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
        }

        .cs-header p {
          margin: 0;
          color: #8888aa;
          font-size: 0.9rem;
        }

        .cs-header-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .cs-tabs {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .cs-tab {
          padding: 0.5rem 1.25rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(255, 255, 255, 0.03);
          color: #8888aa;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .cs-tab:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #c0c0e0;
        }

        .cs-tab.active {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2));
          border-color: rgba(102, 126, 234, 0.4);
          color: #ffffff;
        }

        .cs-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .cs-toolbar-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .cs-search {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: #e0e0f0;
          font-size: 0.85rem;
          width: 280px;
          transition: border-color 0.3s;
        }

        .cs-search:focus {
          outline: none;
          border-color: rgba(102, 126, 234, 0.5);
        }

        .cs-view-toggle {
          display: flex;
          gap: 0.25rem;
          padding: 0.25rem;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .cs-view-btn {
          padding: 0.4rem 0.6rem;
          border-radius: 6px;
          border: none;
          background: transparent;
          color: #8888aa;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cs-view-btn.active {
          background: rgba(102, 126, 234, 0.2);
          color: #ffffff;
        }

        .cs-stats {
          display: flex;
          gap: 1.5rem;
          font-size: 0.85rem;
          color: #8888aa;
        }

        .cs-stats span {
          color: #c0c0e0;
          font-weight: 600;
        }

        .btn-primary {
          padding: 0.6rem 1.25rem;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.5);
        }

        .btn-secondary {
          padding: 0.6rem 1.25rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: #c0c0e0;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s;
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .cs-masonry {
          columns: 4;
          column-gap: 1.25rem;
        }

        @media (max-width: 1400px) { .cs-masonry { columns: 3; } }
        @media (max-width: 1024px) { .cs-masonry { columns: 2; } }
        @media (max-width: 640px) { .cs-masonry { columns: 1; } }

        .cs-asset-card {
          break-inside: avoid;
          margin-bottom: 1.25rem;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cs-asset-card:hover {
          border-color: rgba(102, 126, 234, 0.3);
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        }

        .cs-asset-preview {
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .cs-asset-preview-gradient {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cs-asset-preview-gradient svg {
          opacity: 0.3;
          color: #fff;
        }

        .cs-asset-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .cs-asset-card:hover .cs-asset-overlay {
          opacity: 1;
        }

        .cs-overlay-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cs-overlay-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.1);
        }

        .cs-asset-info {
          padding: 1rem;
        }

        .cs-asset-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: #e0e0f0;
          margin-bottom: 0.35rem;
          line-height: 1.3;
        }

        .cs-asset-type {
          font-size: 0.78rem;
          color: #8888aa;
          margin-bottom: 0.5rem;
        }

        .cs-asset-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-size: 0.75rem;
          color: #6666aa;
          margin-bottom: 0.5rem;
        }

        .cs-asset-meta span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .cs-asset-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cs-status-badge {
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .cs-asset-actions {
          display: flex;
          gap: 0.35rem;
        }

        .cs-asset-action-btn {
          width: 30px;
          height: 30px;
          border-radius: 7px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: #8888aa;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cs-asset-action-btn:hover {
          background: rgba(102, 126, 234, 0.2);
          border-color: rgba(102, 126, 234, 0.4);
          color: #ffffff;
        }

        .cs-generate-section {
          margin-top: 2.5rem;
          padding: 2rem;
          border-radius: 20px;
          border: 1px solid rgba(102, 126, 234, 0.15);
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(20px);
        }

        .cs-generate-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .cs-generate-header h2 {
          font-size: 1.2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea, #f093fb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
        }

        .cs-generate-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .cs-generate-grid { grid-template-columns: 1fr; }
        }

        .cs-form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .cs-form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #8888aa;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .input-glass {
          padding: 0.7rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: #e0e0f0;
          font-size: 0.85rem;
          font-family: inherit;
          transition: border-color 0.3s;
        }

        .input-glass:focus {
          outline: none;
          border-color: rgba(102, 126, 234, 0.5);
        }

        .input-glass::placeholder {
          color: #555577;
        }

        textarea.input-glass {
          resize: vertical;
          min-height: 100px;
        }

        .cs-type-selector {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .cs-type-option {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          color: #8888aa;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .cs-type-option:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .cs-type-option.active {
          background: rgba(102, 126, 234, 0.2);
          border-color: rgba(102, 126, 234, 0.4);
          color: #ffffff;
        }

        .cs-style-options {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .cs-style-chip {
          padding: 0.45rem 1rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          color: #8888aa;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cs-style-chip:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        .cs-style-chip.active {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.25), rgba(118, 75, 162, 0.25));
          border-color: rgba(102, 126, 234, 0.5);
          color: #ffffff;
        }

        .cs-generate-actions {
          grid-column: 1 / -1;
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .cs-loading-spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: cs-spin 0.8s linear infinite;
        }

        @keyframes cs-spin {
          to { transform: rotate(360deg); }
        }

        .cs-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: cs-fadeIn 0.2s ease;
        }

        @keyframes cs-fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .cs-modal {
          width: 90%;
          max-width: 600px;
          max-height: 85vh;
          overflow-y: auto;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(15, 15, 40, 0.95);
          backdrop-filter: blur(30px);
          padding: 2rem;
          animation: cs-slideUp 0.3s ease;
        }

        @keyframes cs-slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .cs-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .cs-modal-header h3 {
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          margin: 0;
        }

        .cs-modal-close {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: #8888aa;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1.1rem;
          transition: all 0.2s;
        }

        .cs-modal-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }

        .cs-detail-preview {
          width: 100%;
          height: 220px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          overflow: hidden;
        }

        .cs-detail-preview svg {
          opacity: 0.25;
          color: #fff;
        }

        .cs-detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .cs-detail-field {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .cs-detail-field .label {
          font-size: 0.75rem;
          color: #6666aa;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .cs-detail-field .value {
          font-size: 0.9rem;
          color: #e0e0f0;
          font-weight: 500;
        }

        .cs-detail-actions {
          display: flex;
          gap: 0.75rem;
        }

        .cs-empty-state {
          text-align: center;
          padding: 4rem 2rem;
          color: #555577;
        }

        .cs-empty-state svg {
          margin-bottom: 1rem;
          opacity: 0.3;
        }

        .cs-empty-state p {
          font-size: 0.9rem;
        }
      `}</style>

      <div className="cs-header">
        <div className="cs-header-left">
          <div className="cs-header-icon">
            <Palette size={28} color="#fff" />
          </div>
          <div>
            <h1>Creative Studio</h1>
            <p>AI-powered asset generation and design management</p>
          </div>
        </div>
        <div className="cs-header-actions">
          <div className="cs-stats">
            <div><span>{allAssets.length}</span> Assets</div>
            <div><span>{allAssets.filter(a => a.status === 'Published').length}</span> Published</div>
          </div>
          <button className="btn-primary" onClick={() => setShowAIModal(true)}>
            <Sparkles size={16} />
            Generate with AI
          </button>
        </div>
      </div>

      <div className="cs-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`cs-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="cs-toolbar">
        <div className="cs-toolbar-left">
          <input
            type="text"
            className="cs-search"
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="cs-view-toggle">
            <button className={`cs-view-btn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')}>
              <Grid size={16} />
            </button>
            <button className={`cs-view-btn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')}>
              <List size={16} />
            </button>
          </div>
        </div>
        <div className="cs-stats">
          Showing <span>{filteredAssets.length}</span> of {allAssets.length} assets
        </div>
      </div>

      {filteredAssets.length > 0 ? (
        <div className="cs-masonry">
          {filteredAssets.map((asset) => {
            const colors = ASSET_GRADIENTS[asset.type] || ['#667eea', '#764ba2'];
            const IconComp = TYPE_ICONS[asset.type] || Image;
            const previewHeight = asset.type === 'Banner' ? 100 : asset.type === 'Video' ? 160 : asset.type === 'Social Media Post' ? 180 : 140;

            return (
              <div key={asset.id} className="cs-asset-card" onClick={() => openDetails(asset)}>
                <div className="cs-asset-preview">
                  <div
                    className="cs-asset-preview-gradient"
                    style={{
                      height: previewHeight,
                      background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
                    }}
                  >
                    <IconComp size={40} />
                  </div>
                  <div className="cs-asset-overlay">
                    <button className="cs-overlay-btn" title="Preview" onClick={(e) => { e.stopPropagation(); openDetails(asset); }}>
                      <Eye size={16} />
                    </button>
                    <button className="cs-overlay-btn" title="Download" onClick={(e) => e.stopPropagation()}>
                      <Download size={16} />
                    </button>
                  </div>
                </div>
                <div className="cs-asset-info">
                  <div className="cs-asset-name">{asset.name}</div>
                  <div className="cs-asset-type">{asset.type}</div>
                  <div className="cs-asset-meta">
                    <span><Image size={12} /> {asset.dimensions}</span>
                    <span><Download size={12} /> {asset.downloads.toLocaleString()}</span>
                  </div>
                  <div className="cs-asset-footer">
                    <span className="cs-status-badge" style={{ background: `${statusColor(asset.status)}22`, color: statusColor(asset.status) }}>
                      {asset.status}
                    </span>
                    <div className="cs-asset-actions">
                      <button className="cs-asset-action-btn" title="Preview" onClick={(e) => { e.stopPropagation(); openDetails(asset); }}>
                        <Eye size={14} />
                      </button>
                      <button className="cs-asset-action-btn" title="Download" onClick={(e) => e.stopPropagation()}>
                        <Download size={14} />
                      </button>
                      <button className="cs-asset-action-btn" title="Edit" onClick={(e) => e.stopPropagation()}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="cs-empty-state">
          <Filter size={48} />
          <p>No assets found matching your criteria</p>
        </div>
      )}

      <div className="cs-generate-section">
        <div className="cs-generate-header">
          <Zap size={22} color="#667eea" />
          <h2>Quick Generate</h2>
        </div>
        <div className="cs-generate-grid">
          <div className="cs-form-group">
            <label>Asset Type</label>
            <div className="cs-type-selector">
              {['Logo', 'Banner', 'Thumbnail', 'Social Media Post', 'Video Thumbnail'].map((t) => (
                <button
                  key={t}
                  className={`cs-type-option ${genType === t ? 'active' : ''}`}
                  onClick={() => setGenType(t)}
                >
                  {t === 'Logo' && <Palette size={14} />}
                  {t === 'Banner' && <Layout size={14} />}
                  {t === 'Thumbnail' && <Image size={14} />}
                  {t === 'Social Media Post' && <Type size={14} />}
                  {t === 'Video Thumbnail' && <Film size={14} />}
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="cs-form-group">
            <label>Style</label>
            <div className="cs-style-options">
              {styleOptions.map((s) => (
                <button
                  key={s}
                  className={`cs-style-chip ${genStyle === s ? 'active' : ''}`}
                  onClick={() => setGenStyle(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="cs-form-group" style={{ gridColumn: '1 / -1' }}>
            <label>Description</label>
            <textarea
              className="input-glass"
              placeholder="Describe the asset you want to generate... e.g. 'A modern logo for an AI education platform with circuit board motifs and a graduation cap'"
              value={genDescription}
              onChange={(e) => setGenDescription(e.target.value)}
              rows={4}
            />
          </div>
          <div className="cs-generate-actions">
            <button className="btn-secondary" onClick={() => { setGenDescription(''); setGenType('Logo'); setGenStyle('Modern'); }}>
              Reset
            </button>
            <button className="btn-primary" onClick={() => setShowAIModal(true)} disabled={!genDescription.trim()}>
              <Sparkles size={16} />
              Generate with AI
            </button>
          </div>
        </div>
      </div>

      {showAIModal && (
        <AdminRestrictionModal onClose={() => setShowAIModal(false)} />
      )}

      {showDetailsModal && detailsAsset && (
        <div className="cs-modal-overlay" onClick={() => setShowDetailsModal(false)}>
          <div className="cs-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cs-modal-header">
              <h3>{detailsAsset.name}</h3>
              <button className="cs-modal-close" onClick={() => setShowDetailsModal(false)}>
                ✕
              </button>
            </div>
            <div
              className="cs-detail-preview"
              style={{
                background: `linear-gradient(135deg, ${ASSET_GRADIENTS[detailsAsset.type]?.[0] || '#667eea'}, ${ASSET_GRADIENTS[detailsAsset.type]?.[1] || '#764ba2'})`,
              }}
            >
              {(() => {
                const Ic = TYPE_ICONS[detailsAsset.type] || Image;
                return <Ic size={64} />;
              })()}
            </div>
            <div className="cs-detail-grid">
              <div className="cs-detail-field">
                <span className="label">Type</span>
                <span className="value">{detailsAsset.type}</span>
              </div>
              <div className="cs-detail-field">
                <span className="label">Dimensions</span>
                <span className="value">{detailsAsset.dimensions}</span>
              </div>
              <div className="cs-detail-field">
                <span className="label">Created</span>
                <span className="value">{detailsAsset.created}</span>
              </div>
              <div className="cs-detail-field">
                <span className="label">Downloads</span>
                <span className="value">{detailsAsset.downloads.toLocaleString()}</span>
              </div>
              <div className="cs-detail-field">
                <span className="label">Status</span>
                <span className="value" style={{ color: statusColor(detailsAsset.status) }}>{detailsAsset.status}</span>
              </div>
              <div className="cs-detail-field">
                <span className="label">Asset ID</span>
                <span className="value">AST-{String(detailsAsset.id).padStart(4, '0')}</span>
              </div>
            </div>
            <div className="cs-detail-field" style={{ marginBottom: '1.5rem' }}>
              <span className="label">Description</span>
              <span className="value">{detailsAsset.description}</span>
            </div>
            <div className="cs-detail-actions">
              <button className="btn-secondary" onClick={() => setShowDetailsModal(false)}>
                Close
              </button>
              <button className="btn-secondary">
                <Plus size={16} /> Edit
              </button>
              <button className="btn-primary">
                <Download size={16} /> Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
