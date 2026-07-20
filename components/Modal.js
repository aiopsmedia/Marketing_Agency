'use client';
import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, maxWidth = 'max-w-md' }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn" />
      <div
        className={`relative ${maxWidth} w-full glass-card-static p-0 animate-scaleIn shadow-2xl`}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-muted)] hover:text-white hover:bg-white/10 transition-all"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function DataRestrictionModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Access Restricted" maxWidth="max-w-lg">
      <div className="text-center py-4">
        <div className="w-16 h-16 rounded-full bg-[#EF4444]/10 flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h4 className="text-white text-lg font-semibold mb-2">Locked by the company</h4>
        <p className="text-[var(--color-text-muted)] text-sm mb-6 leading-relaxed">
          Lead details are restricted and cannot be viewed at this time. Please contact your administrator for access.
        </p>
        <button onClick={onClose} className="btn-primary w-full justify-center">
          Understood
        </button>
      </div>
    </Modal>
  );
}

export function AdminRestrictionModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Administrator Access Required" maxWidth="max-w-lg">
      <div className="text-center py-4">
        <div className="w-16 h-16 rounded-full bg-[#F59E0B]/10 flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="M12 8v4"/>
            <path d="M12 16h.01"/>
          </svg>
        </div>
        <h4 className="text-white text-lg font-semibold mb-2">This feature requires administrator approval</h4>
        <p className="text-[var(--color-text-muted)] text-sm mb-6 leading-relaxed">
          This feature is available only after administrator approval. Please contact your administrator to enable publishing permissions.
        </p>
        <button onClick={onClose} className="btn-primary w-full justify-center">
          Understood
        </button>
      </div>
    </Modal>
  );
}
