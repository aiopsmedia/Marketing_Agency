'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import {
  MessageCircle, Send, Users, BarChart3, Clock, CheckCircle,
  Filter, Search, Phone, MoreHorizontal, Plus, ArrowRight,
  Bot, Workflow, ChevronRight
} from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import KPICard from '../../components/KPICard';
import StatusDot from '../../components/StatusDot';
import { AdminRestrictionModal, DataRestrictionModal } from '../../components/Modal';
import { initData } from '../../lib/store';
import { formatNumber, formatDate, timeAgo } from '../../lib/utils';

const WA_GREEN = '#25D366';
const WA_GREEN_DARK = '#128C7E';
const TABS = ['Inbox', 'Broadcast', 'Templates', 'Flows', 'Chatbot', 'Analytics'];

const broadcastLists = [
  { id: 'bc-1', name: 'New Admissions 2026', audience: 12480, status: 'Active', sentDate: '2026-07-10T10:30:00Z', delivered: 12200, read: 8900, replied: 2100 },
  { id: 'bc-2', name: 'Summer Camp Reminder', audience: 8350, status: 'Completed', sentDate: '2026-07-05T09:00:00Z', delivered: 8200, read: 6100, replied: 1450 },
  { id: 'bc-3', name: 'Open House Invitation', audience: 15600, status: 'Scheduled', sentDate: '2026-07-20T08:00:00Z', delivered: 0, read: 0, replied: 0 },
  { id: 'bc-4', name: 'Scholarship Alert', audience: 6200, status: 'Active', sentDate: '2026-07-08T14:00:00Z', delivered: 6050, read: 4800, replied: 980 },
  { id: 'bc-5', name: 'Parent Feedback Survey', audience: 9800, status: 'Completed', sentDate: '2026-07-01T11:00:00Z', delivered: 9600, read: 5200, replied: 3200 },
  { id: 'bc-6', name: 'Board Results Announcement', audience: 18500, status: 'Completed', sentDate: '2026-06-28T10:00:00Z', delivered: 18200, read: 14600, replied: 5100 },
  { id: 'bc-7', name: 'Alumni Reunion Invite', audience: 4300, status: 'Draft', sentDate: null, delivered: 0, read: 0, replied: 0 },
  { id: 'bc-8', name: 'Festival Greetings - Eid', audience: 7800, status: 'Active', sentDate: '2026-06-25T07:00:00Z', delivered: 7600, read: 6400, replied: 890 },
];

const templates = [
  { id: 'tpl-1', name: 'Admission Enquiry Reply', category: 'Marketing', status: 'Approved', body: 'Hello {{name}},\n\nThank you for your interest in {{school}}! We would be happy to share our admission details.\n\n📅 Open House: {{date}}\n📍 Campus: {{location}}\n\nShall we schedule a campus visit for you?\n\nBest regards,\n{{agent}}', variables: ['name', 'school', 'date', 'location', 'agent'], lastUsed: '2026-07-14T08:30:00Z', uses: 342 },
  { id: 'tpl-2', name: 'Fee Structure Share', category: 'Marketing', status: 'Approved', body: 'Hi {{name}},\n\nHere is the fee structure for {{class}} at {{school}}:\n\n💰 Tuition: ₹{{tuition}}/year\n🏫 Infrastructure: ₹{{infra}}\n🚌 Transport: ₹{{transport}}/year\n\nEarly bird discount of 10% available!\n\nReply YES for more details.', variables: ['name', 'class', 'school', 'tuition', 'infra', 'transport'], lastUsed: '2026-07-13T14:00:00Z', uses: 189 },
  { id: 'tpl-3', name: 'Event Invitation', category: 'Notification', status: 'Approved', body: 'You\'re invited! 🎉\n\n{{event_name}} at {{school}}\n📅 {{date}} | ⏰ {{time}}\n📍 {{venue}}\n\nRSVP by replying with YES or NO.', variables: ['event_name', 'school', 'date', 'time', 'venue'], lastUsed: '2026-07-10T10:00:00Z', uses: 567 },
  { id: 'tpl-4', name: 'Scholarship Notification', category: 'Marketing', status: 'Approved', body: 'Dear {{name}},\n\nGreat news! Your child {{student}} is eligible for a {{percent}}% scholarship at {{school}}.\n\n📋 Merit: {{criteria}}\n💰 Annual savings: ₹{{amount}}\n\nLimited seats! Apply before {{deadline}}.\n\nReply INFO for details.', variables: ['name', 'student', 'percent', 'school', 'criteria', 'amount', 'deadline'], lastUsed: '2026-07-12T09:00:00Z', uses: 423 },
  { id: 'tpl-5', name: 'Follow-up Message', category: 'Follow-up', status: 'Approved', body: 'Hi {{name}}, just following up on our conversation about {{topic}}.\n\nWe\'d love to answer any questions you may have. Feel free to call us at {{phone}} or reply here.\n\nHave a great day! 😊', variables: ['name', 'topic', 'phone'], lastUsed: '2026-07-14T11:00:00Z', uses: 891 },
  { id: 'tpl-6', name: 'Results Announcement', category: 'Notification', status: 'Pending', body: 'Congratulations! 🎉\n\nBoard results for {{year}} are out!\n\n📊 Pass percentage: {{pass_rate}}%\n🏆 Distinction holders: {{distinction}}\n🌟 Top scorer: {{topper}} ({{marks}}%)\n\nView detailed results: {{link}}\n\nProud of our students! 💪', variables: ['year', 'pass_rate', 'distinction', 'topper', 'marks', 'link'], lastUsed: null, uses: 0 },
];

const flows = [
  { id: 'fl-1', name: 'New Lead Welcome', status: 'Active', nodes: 5, connections: 4, triggers: 1240, conversions: 380 },
  { id: 'fl-2', name: 'Admission Follow-up', status: 'Active', nodes: 7, connections: 6, triggers: 890, conversions: 210 },
  { id: 'fl-3', name: 'Event Registration', status: 'Paused', nodes: 4, connections: 3, triggers: 560, conversions: 320 },
  { id: 'fl-4', name: 'Fee Reminder', status: 'Active', nodes: 3, connections: 2, triggers: 2100, conversions: 1800 },
  { id: 'fl-5', name: 'Parent Feedback', status: 'Draft', nodes: 6, connections: 5, triggers: 0, conversions: 0 },
];

const chatbots = [
  { id: 'cb-1', name: 'Admission Bot', status: 'Active', intents: 45, accuracy: 92, conversations: 8540, resolved: 7200, avgResponse: '1.2s', lastTrained: '2026-07-10T00:00:00Z' },
  { id: 'cb-2', name: 'FAQ Bot', status: 'Active', intents: 120, accuracy: 88, conversations: 15200, resolved: 12800, avgResponse: '0.8s', lastTrained: '2026-07-12T00:00:00Z' },
  { id: 'cb-3', name: 'Fee Enquiry Bot', status: 'Active', intents: 28, accuracy: 95, conversations: 4200, resolved: 3900, avgResponse: '1.0s', lastTrained: '2026-07-08T00:00:00Z' },
  { id: 'cb-4', name: 'Support Bot', status: 'Paused', intents: 67, accuracy: 78, conversations: 3100, resolved: 1900, avgResponse: '2.5s', lastTrained: '2026-06-20T00:00:00Z' },
];

const chatMessageSamples = [
  { from: 'user', text: 'Hi, I\'m looking for admission details for my daughter.' },
  { from: 'agent', text: 'Hello! Welcome to OzoneEducation. We\'d be happy to help. Which class is your daughter joining?' },
  { from: 'user', text: 'She is in 5th grade currently, so 6th grade admission.' },
  { from: 'agent', text: 'Great! We have limited seats available for Class 6th. Would you like to:\n\n1. Schedule a campus visit\n2. Get the fee structure\n3. Know about our curriculum' },
  { from: 'user', text: 'Can you share the fee structure?' },
  { from: 'agent', text: 'Here is the fee structure for Class 6th:\n\n💰 Tuition: ₹85,000/year\n🏫 Infrastructure: ₹15,000\n🚌 Transport: ₹25,000/year\n📚 Materials: ₹8,000\n\n✨ Early bird discount: 10% off if you register before Aug 15th!\n\nWould you like to schedule a campus visit to see our facilities?' },
  { from: 'user', text: 'That sounds good. What about scholarships?' },
  { from: 'agent', text: 'We offer merit-based scholarships up to 50%:\n\n🏆 90%+ marks: 50% scholarship\n🥈 80-89% marks: 30% scholarship\n🥉 70-79% marks: 15% scholarship\n\nYour child would need to appear for our entrance assessment. Shall I book an assessment slot?' },
];

export default function WhatsAppPage() {
  const data = initData();
  const [locked] = useState(true);
  const chats = data.whatsappChats || [];
  const [activeTab, setActiveTab] = useState('Inbox');
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [adminModal, setAdminModal] = useState(false);
  const [chatFilter, setChatFilter] = useState('all');
  const [broadcastFilter, setBroadcastFilter] = useState('all');
  const [templateSearch, setTemplateSearch] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const messagesEndRef = useRef(null);

  const filteredChats = useMemo(() => {
    let result = [...chats];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.lastMessage.toLowerCase().includes(q));
    }
    if (chatFilter !== 'all') {
      result = result.filter(c => c.status.toLowerCase() === chatFilter);
    }
    return result.sort((a, b) => new Date(b.lastMessageTime || b.timestamp) - new Date(a.lastMessageTime || a.timestamp));
  }, [chats, searchQuery, chatFilter]);

  const filteredBroadcasts = useMemo(() => {
    if (broadcastFilter === 'all') return broadcastLists;
    return broadcastLists.filter(b => b.status.toLowerCase() === broadcastFilter);
  }, [broadcastFilter]);

  const filteredTemplates = useMemo(() => {
    if (!templateSearch) return templates;
    const q = templateSearch.toLowerCase();
    return templates.filter(t => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }, [templateSearch]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedChat]);

  const totalUnread = chats.reduce((sum, c) => sum + c.unread, 0);

  const handleSend = () => {
    setAdminModal(true);
    setMessageInput('');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Inbox': return renderInbox();
      case 'Broadcast': return renderBroadcast();
      case 'Templates': return renderTemplates();
      case 'Flows': return renderFlows();
      case 'Chatbot': return renderChatbot();
      case 'Analytics': return renderAnalytics();
      default: return null;
    }
  };

  function renderInbox() {
    return (
      <div style={{ display: 'flex', gap: '16px', height: 'calc(100vh - 260px)', minHeight: '600px' }}>
        <div style={{ width: '380px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
              <input
                className="input-glass"
                placeholder="Search chats..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '36px', height: '40px' }}
              />
            </div>
            <select
              className="input-glass"
              value={chatFilter}
              onChange={e => setChatFilter(e.target.value)}
              style={{ width: 'auto', minWidth: '110px', height: '40px' }}
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="archived">Archived</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', padding: '0 4px' }}>
            {filteredChats.length} conversations · {totalUnread} unread
          </div>
          <div style={{ flex: 1, overflowY: 'auto', borderRadius: '12px' }}>
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '12px 14px', cursor: 'pointer', borderRadius: '12px',
                  background: selectedChat?.id === chat.id ? 'rgba(37, 211, 102, 0.1)' : 'transparent',
                  borderLeft: selectedChat?.id === chat.id ? `3px solid ${WA_GREEN}` : '3px solid transparent',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { if (selectedChat?.id !== chat.id) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                onMouseLeave={e => { if (selectedChat?.id !== chat.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: `linear-gradient(135deg, ${WA_GREEN}40, ${WA_GREEN_DARK}40)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: WA_GREEN, fontWeight: '700', fontSize: '16px', flexShrink: 0,
                }}>
                  {chat.name.charAt(0)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                    <span style={{ fontWeight: '600', fontSize: '14px', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px' }}>{chat.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', flexShrink: 0 }}>{timeAgo(chat.lastMessageTime || chat.timestamp)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>{chat.lastMessage}</span>
                    {chat.unread > 0 && (
                      <span style={{
                        background: WA_GREEN, color: '#000', fontWeight: '700', fontSize: '11px',
                        borderRadius: '50%', minWidth: '20px', height: '20px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: '0 5px',
                      }}>{chat.unread}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {selectedChat ? (
            <div className="glass-card-static" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: `linear-gradient(135deg, ${WA_GREEN}40, ${WA_GREEN_DARK}40)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: WA_GREEN, fontWeight: '700', fontSize: '15px',
                }}>{selectedChat.name.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: 'white', fontSize: '15px' }}>{selectedChat.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <StatusDot status={selectedChat.status === 'Active' ? 'active' : selectedChat.status === 'Archived' ? 'paused' : 'failed'} size="xs" />
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{selectedChat.phone}</span>
                  </div>
                </div>
                <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                  <Phone size={14} /> Call
                </button>
                <button className="btn-secondary" style={{ padding: '8px', borderRadius: '8px' }}>
                  <MoreHorizontal size={16} />
                </button>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ textAlign: 'center', padding: '20px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  <div style={{ marginBottom: '4px' }}>🔒 Messages are end-to-end encrypted</div>
                  <div>{selectedChat.messages} messages in this conversation</div>
                </div>
                {chatMessageSamples.map((msg, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-start' : 'flex-end' }}>
                    <div style={{
                      maxWidth: '65%', padding: '10px 14px', borderRadius: '16px', fontSize: '14px', lineHeight: '1.5',
                      background: msg.from === 'user' ? 'rgba(255,255,255,0.08)' : `linear-gradient(135deg, ${WA_GREEN}30, ${WA_GREEN_DARK}30)`,
                      color: 'white', border: msg.from === 'user' ? '1px solid rgba(255,255,255,0.08)' : `1px solid ${WA_GREEN}30`,
                      whiteSpace: 'pre-line',
                    }}>
                      <div>{msg.text}</div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px', textAlign: 'right' }}>
                        {new Date(Date.now() - (chatMessageSamples.length - i) * 300000).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        {msg.from === 'agent' && <span style={{ color: WA_GREEN, marginLeft: '4px' }}>✓✓</span>}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <input
                  className="input-glass"
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={e => setMessageInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
                  style={{ flex: 1 }}
                />
                <button
                  onClick={handleSend}
                  className="btn-primary"
                  style={{ background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})`, padding: '10px 18px', borderRadius: '12px' }}
                >
                  <Send size={16} /> Send
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-card-static" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '16px' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `${WA_GREEN}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MessageCircle size={36} style={{ color: WA_GREEN }} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ color: 'white', fontWeight: '600', marginBottom: '6px' }}>Select a conversation</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>Choose from {filteredChats.length} conversations on the left</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  function renderBroadcast() {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'active', 'completed', 'scheduled', 'draft'].map(f => (
              <button
                key={f}
                onClick={() => setBroadcastFilter(f)}
                className={broadcastFilter === f ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '6px 14px', fontSize: '12px', textTransform: 'capitalize' }}
              >{f}</button>
            ))}
          </div>
          <button className="btn-primary" onClick={() => setAdminModal(true)} style={{ background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})` }}>
            <Plus size={16} /> New Broadcast
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredBroadcasts.map((bc, i) => (
            <GlassCard key={bc.id} className={`animate-fadeIn stagger-${(i % 6) + 1}`} padding={false}>
              <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '14px',
                  background: `linear-gradient(135deg, ${WA_GREEN}20, ${WA_GREEN_DARK}20)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Send size={20} style={{ color: WA_GREEN }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <span style={{ fontWeight: '600', color: 'white', fontSize: '15px' }}>{bc.name}</span>
                    <StatusDot status={bc.status === 'Active' ? 'active' : bc.status === 'Completed' ? 'completed' : bc.status === 'Scheduled' ? 'pending' : 'paused'} />
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{bc.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                    <span><Users size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />{formatNumber(bc.audience)} contacts</span>
                    {bc.delivered > 0 && <span><CheckCircle size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />{formatNumber(bc.delivered)} delivered</span>}
                    {bc.read > 0 && <span>👁 {formatNumber(bc.read)} read</span>}
                    {bc.replied > 0 && <span>💬 {formatNumber(bc.replied)} replied</span>}
                  </div>
                </div>
                {bc.sentDate && (
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>{formatDate(bc.sentDate)}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px' }}>{timeAgo(bc.sentDate)}</div>
                  </div>
                )}
                <button className="btn-secondary" style={{ padding: '8px 14px', fontSize: '12px' }}>
                  Details <ChevronRight size={14} />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    );
  }

  function renderTemplates() {
    return (
      <div>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input
              className="input-glass"
              placeholder="Search templates..."
              value={templateSearch}
              onChange={e => setTemplateSearch(e.target.value)}
              style={{ paddingLeft: '36px' }}
            />
          </div>
          <button className="btn-primary" onClick={() => setAdminModal(true)} style={{ background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})` }}>
            <Plus size={16} /> Create Template
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
          {filteredTemplates.map((tpl, i) => (
            <GlassCard key={tpl.id} className={`animate-fadeIn stagger-${(i % 6) + 1}`} padding={false}>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontWeight: '600', color: 'white', fontSize: '15px', marginBottom: '4px' }}>{tpl.name}</div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '6px', background: 'rgba(37, 211, 102, 0.15)', color: WA_GREEN }}>{tpl.category}</span>
                      <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '6px', background: tpl.status === 'Approved' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: tpl.status === 'Approved' ? '#22C55E' : '#F59E0B' }}>{tpl.status}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: WA_GREEN }}>{tpl.uses}</div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>uses</div>
                  </div>
                </div>
                <div style={{
                  background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '14px',
                  fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: '1.6',
                  whiteSpace: 'pre-line', maxHeight: '120px', overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}>
                  {tpl.body}
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
                  {tpl.variables.map(v => (
                    <span key={v} style={{ fontSize: '10px', padding: '2px 8px', borderRadius: '4px', background: 'rgba(124, 58, 237, 0.15)', color: '#8B5CF6', fontWeight: '500' }}>{'{{'}{v}{'}}'}</span>
                  ))}
                </div>
                {tpl.lastUsed && (
                  <div style={{ marginTop: '10px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                    Last used {timeAgo(tpl.lastUsed)}
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    );
  }

  function renderFlows() {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>Flow Builder</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '2px' }}>Visual automation flows for WhatsApp conversations</p>
          </div>
          <button className="btn-primary" onClick={() => setAdminModal(true)} style={{ background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})` }}>
            <Plus size={16} /> New Flow
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {flows.map((flow, i) => (
            <GlassCard key={flow.id} className={`animate-fadeIn stagger-${(i % 6) + 1}`} padding={false}>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontWeight: '600', color: 'white', fontSize: '15px', marginBottom: '6px' }}>{flow.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <StatusDot status={flow.status === 'Active' ? 'active' : flow.status === 'Paused' ? 'paused' : 'pending'} />
                      <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{flow.status}</span>
                    </div>
                  </div>
                  <Workflow size={20} style={{ color: WA_GREEN, opacity: 0.6 }} />
                </div>

                <div style={{
                  background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '16px', marginBottom: '16px',
                  border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <div style={{
                      padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '600',
                      background: 'rgba(37, 211, 102, 0.2)', color: WA_GREEN, border: `1px solid ${WA_GREEN}40`,
                    }}>Trigger</div>
                    {Array.from({ length: Math.min(flow.nodes - 1, 4) }).map((_, j) => (
                      <span key={j} style={{ color: WA_GREEN, fontSize: '14px' }}>→</span>
                    ))}
                    <div style={{
                      padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '600',
                      background: 'rgba(124, 58, 237, 0.2)', color: '#8B5CF6', border: '1px solid rgba(124, 58, 237, 0.4)',
                    }}>End</div>
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--color-text-muted)' }}>
                    {flow.nodes} nodes · {flow.connections} connections
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Triggers: </span>
                    <span style={{ color: 'white', fontWeight: '600' }}>{formatNumber(flow.triggers)}</span>
                  </div>
                  <div>
                    <span style={{ color: 'var(--color-text-muted)' }}>Conversions: </span>
                    <span style={{ color: WA_GREEN, fontWeight: '600' }}>{formatNumber(flow.conversions)}</span>
                  </div>
                  {flow.triggers > 0 && (
                    <div>
                      <span style={{ color: 'var(--color-text-muted)' }}>Rate: </span>
                      <span style={{ color: '#8B5CF6', fontWeight: '600' }}>{((flow.conversions / flow.triggers) * 100).toFixed(1)}%</span>
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    );
  }

  function renderChatbot() {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>AI Chatbot Configuration</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '2px' }}>Manage and train your WhatsApp chatbots</p>
          </div>
          <button className="btn-primary" onClick={() => setAdminModal(true)} style={{ background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})` }}>
            <Plus size={16} /> New Chatbot
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
          {chatbots.map((bot, i) => (
            <GlassCard key={bot.id} className={`animate-fadeIn stagger-${(i % 6) + 1}`} padding={false}>
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: `linear-gradient(135deg, ${WA_GREEN}20, #7C3AED20)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Bot size={22} style={{ color: WA_GREEN }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', color: 'white', fontSize: '15px' }}>{bot.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                        <StatusDot status={bot.status === 'Active' ? 'active' : 'paused'} size="xs" />
                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{bot.status}</span>
                      </div>
                    </div>
                  </div>
                  <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                    Configure
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
                  {[
                    { label: 'Intents', value: bot.intents },
                    { label: 'Accuracy', value: `${bot.accuracy}%` },
                    { label: 'Conversations', value: formatNumber(bot.conversations) },
                    { label: 'Resolved', value: formatNumber(bot.resolved) },
                  ].map(stat => (
                    <div key={stat.label} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '10px 12px' }}>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginBottom: '2px' }}>{stat.label}</div>
                      <div style={{ fontSize: '16px', fontWeight: '700', color: stat.label === 'Accuracy' ? WA_GREEN : 'white' }}>{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                    Avg response: <span style={{ color: 'white' }}>{bot.avgResponse}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                    Trained {timeAgo(bot.lastTrained)}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    );
  }

  function renderAnalytics() {
    const msgVolumeData = [
      { day: 'Mon', sent: 1240, delivered: 1180, read: 890, replied: 320 },
      { day: 'Tue', sent: 1560, delivered: 1480, read: 1100, replied: 410 },
      { day: 'Wed', sent: 1890, delivered: 1780, read: 1350, replied: 520 },
      { day: 'Thu', sent: 1420, delivered: 1340, read: 980, replied: 370 },
      { day: 'Fri', sent: 2100, delivered: 1980, read: 1560, replied: 610 },
      { day: 'Sat', sent: 1780, delivered: 1690, read: 1280, replied: 480 },
      { day: 'Sun', sent: 980, delivered: 920, read: 680, replied: 240 },
    ];
    const maxVal = Math.max(...msgVolumeData.map(d => d.sent));

    return (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px', marginBottom: '24px' }}>
          <KPICard title="Total Messages" value={42800} change={12.5} icon={MessageCircle} color={WA_GREEN} delay={0} />
          <KPICard title="Delivered" value={40200} change={10.2} icon={CheckCircle} color="#3B82F6" delay={80} />
          <KPICard title="Read" value={30600} change={8.7} icon={BarChart3} color="#8B5CF6" delay={160} />
          <KPICard title="Replied" value={12400} change={15.3} icon={Users} color="#F59E0B" delay={240} />
          <KPICard title="Click Rate" value={29.1} change={3.2} icon={ArrowRight} color={WA_GREEN} suffix="%" delay={320} />
        </div>

        <GlassCard padding={false}>
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ color: 'white', fontWeight: '600', fontSize: '16px' }}>Message Volume</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '2px' }}>Daily message statistics this week</p>
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '12px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: WA_GREEN }} /> Sent
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#3B82F6' }} /> Delivered
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#8B5CF6' }} /> Read
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#F59E0B' }} /> Replied
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '220px', padding: '0 10px' }}>
              {msgVolumeData.map((d, i) => (
                <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', height: '100%', justifyContent: 'flex-end' }}>
                  <div style={{ display: 'flex', gap: '3px', alignItems: 'flex-end', height: '180px' }}>
                    {[{ val: d.sent, color: WA_GREEN }, { val: d.delivered, color: '#3B82F6' }, { val: d.read, color: '#8B5CF6' }, { val: d.replied, color: '#F59E0B' }].map((bar, j) => (
                      <div
                        key={j}
                        style={{
                          width: '12px', borderRadius: '4px 4px 0 0',
                          height: `${(bar.val / maxVal) * 100}%`,
                          background: `linear-gradient(to top, ${bar.color}80, ${bar.color})`,
                          transition: 'height 0.5s ease',
                          minHeight: '4px',
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '500' }}>{d.day}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
          <GlassCard>
            <h4 style={{ color: 'white', fontWeight: '600', fontSize: '15px', marginBottom: '16px' }}>Delivery Funnel</h4>
            {[
              { label: 'Sent', value: 42800, pct: 100, color: WA_GREEN },
              { label: 'Delivered', value: 40200, pct: 93.9, color: '#3B82F6' },
              { label: 'Read', value: 30600, pct: 71.5, color: '#8B5CF6' },
              { label: 'Replied', value: 12400, pct: 29.0, color: '#F59E0B' },
              { label: 'Clicked', value: 8900, pct: 20.8, color: WA_GREEN },
            ].map((item, i) => (
              <div key={item.label} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>{item.label}</span>
                  <span style={{ fontSize: '13px', color: 'white', fontWeight: '600' }}>{formatNumber(item.value)}</span>
                </div>
                <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{
                    height: '100%', borderRadius: '3px', width: `${item.pct}%`,
                    background: `linear-gradient(90deg, ${item.color}80, ${item.color})`,
                    animation: `progressFill 1s ease-out ${i * 0.15}s both`,
                  }} />
                </div>
              </div>
            ))}
          </GlassCard>
          <GlassCard>
            <h4 style={{ color: 'white', fontWeight: '600', fontSize: '15px', marginBottom: '16px' }}>Peak Hours</h4>
            {[
              { hour: '9:00 AM', activity: 85 },
              { hour: '10:00 AM', activity: 92 },
              { hour: '11:00 AM', activity: 78 },
              { hour: '12:00 PM', activity: 45 },
              { hour: '2:00 PM', activity: 70 },
              { hour: '3:00 PM', activity: 88 },
              { hour: '4:00 PM', activity: 95 },
              { hour: '5:00 PM', activity: 82 },
              { hour: '7:00 PM', activity: 65 },
              { hour: '8:00 PM', activity: 55 },
            ].map((h, i) => (
              <div key={h.hour} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', width: '70px', flexShrink: 0 }}>{h.hour}</span>
                <div style={{ flex: 1, height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{
                    height: '100%', borderRadius: '4px', width: `${h.activity}%`,
                    background: `linear-gradient(90deg, ${WA_GREEN}60, ${WA_GREEN})`,
                    transition: 'width 0.8s ease',
                  }} />
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', width: '30px', textAlign: 'right' }}>{h.activity}%</span>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ padding: '0 0 32px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '14px',
            background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 20px ${WA_GREEN}40`,
          }}>
            <MessageCircle size={24} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'white', letterSpacing: '-0.02em' }}>WhatsApp Marketing</h1>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              {chats.length} conversations · {formatNumber(chats.reduce((s, c) => s + c.messages, 0))} total messages
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-secondary">
            <Filter size={16} /> Filters
          </button>
          <button className="btn-primary" onClick={() => setAdminModal(true)} style={{ background: `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})` }}>
            <Plus size={16} /> New Campaign
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '14px', padding: '4px', border: '1px solid rgba(255,255,255,0.06)' }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setSelectedChat(null); }}
            style={{
              flex: 1, padding: '10px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer',
              fontSize: '13px', fontWeight: '600', transition: 'all 0.2s ease',
              background: activeTab === tab ? `linear-gradient(135deg, ${WA_GREEN}, ${WA_GREEN_DARK})` : 'transparent',
              color: activeTab === tab ? 'white' : 'var(--color-text-muted)',
              boxShadow: activeTab === tab ? `0 4px 15px ${WA_GREEN}30` : 'none',
            }}
          >
            {tab}
            {tab === 'Inbox' && totalUnread > 0 && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(255,255,255,0.2)', borderRadius: '10px', padding: '1px 6px',
                fontSize: '10px', marginLeft: '6px', fontWeight: '700',
              }}>{totalUnread}</span>
            )}
          </button>
        ))}
      </div>

      {locked ? (
        <div className="flex items-center justify-center py-24">
          <DataRestrictionModal open={true} onClose={() => {}} />
        </div>
      ) : renderTabContent()}

      <AdminRestrictionModal open={adminModal} onClose={() => setAdminModal(false)} />
    </div>
  );
}
