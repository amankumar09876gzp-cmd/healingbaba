import React, { useState, useEffect } from 'react';
import { X, Mail, CheckCircle2, AlertCircle, Send, Key, ShieldCheck, HelpCircle, RefreshCw } from 'lucide-react';

interface SmtpConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SmtpConfigModal: React.FC<SmtpConfigModalProps> = ({ isOpen, onClose }) => {
  const [smtpStatus, setSmtpStatus] = useState<any>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  
  // Custom test inputs
  const [testUser, setTestUser] = useState('');
  const [testPass, setTestPass] = useState('');
  const [testRecipient, setTestRecipient] = useState('');
  
  const [sendingTest, setSendingTest] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const checkStatus = async () => {
    setLoadingStatus(true);
    try {
      const res = await fetch('/api/smtp-status');
      const data = await res.json();
      setSmtpStatus(data);
      if (data.senderEmail && !testUser) setTestUser(data.senderEmail);
      if (data.notificationEmail && !testRecipient) setTestRecipient(data.notificationEmail);
    } catch (err) {
      console.error('Failed to fetch SMTP status:', err);
    } finally {
      setLoadingStatus(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      checkStatus();
      setTestResult(null);
    }
  }, [isOpen]);

  const handleTestSmtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingTest(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/test-smtp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: testUser.trim(),
          pass: testPass.trim(),
          recipient: testRecipient.trim() || testUser.trim()
        })
      });

      const data = await res.json();
      setTestResult({
        success: data.success,
        message: data.message
      });

      if (data.success) {
        checkStatus();
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || 'Failed to send test email.'
      });
    } finally {
      setSendingTest(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-brand-white rounded-3xl overflow-hidden shadow-2xl border border-brand-accent/20 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-brand-dark text-brand-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/20 border border-brand-primary/40 flex items-center justify-center text-brand-primary shrink-0">
              <Mail className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Gmail SMTP Setup & Email Receiver</h3>
              <p className="text-xs text-slate-300">Receive patient booking notifications directly in your Gmail inbox</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700">
          
          {/* Status Banner */}
          <div className={`p-4 rounded-2xl border flex items-start justify-between gap-4 ${
            smtpStatus?.configured && smtpStatus?.verified
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
              : 'bg-amber-50/80 border-amber-200 text-amber-900'
          }`}>
            <div className="flex items-start gap-3">
              {smtpStatus?.configured && smtpStatus?.verified ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <p className="font-bold text-sm">
                  {smtpStatus?.configured && smtpStatus?.verified
                    ? 'Gmail SMTP Server is Active & Verified'
                    : 'Gmail SMTP Environment Setup Needed'}
                </p>
                <p className="text-xs leading-relaxed opacity-90">
                  {smtpStatus?.message || 'Checking backend SMTP configuration...'}
                </p>
                {smtpStatus?.senderEmail && (
                  <p className="text-xs font-mono font-medium text-slate-600 pt-1">
                    Sender: <span className="text-brand-dark">{smtpStatus.senderEmail}</span> | Recipient: <span className="text-brand-dark">{smtpStatus.notificationEmail}</span>
                  </p>
                )}
              </div>
            </div>

            <button
              onClick={checkStatus}
              disabled={loadingStatus}
              className="p-2 hover:bg-black/5 rounded-lg text-slate-600 transition-colors cursor-pointer shrink-0"
              title="Refresh SMTP status"
            >
              <RefreshCw className={`w-4 h-4 ${loadingStatus ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Quick How-To Instructions */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <h4 className="font-bold text-sm text-brand-dark flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-primary" />
              How to enable Gmail SMTP for receiving emails:
            </h4>
            <ol className="text-xs text-slate-600 space-y-2 list-decimal list-inside pl-1 leading-relaxed">
              <li>Open your Google Account (<strong className="text-slate-800">myaccount.google.com</strong>) and navigate to <strong className="text-slate-800">Security</strong>.</li>
              <li>Ensure <strong className="text-slate-800">2-Step Verification</strong> is turned ON.</li>
              <li>Search for <strong className="text-slate-800">"App passwords"</strong> in the search bar.</li>
              <li>Create a new App Password (name it <span className="font-mono text-brand-primary">Healing Baba Website</span>) and copy the 16-character code.</li>
              <li>Enter your Gmail and 16-char code below to test sending an email immediately!</li>
            </ol>
          </div>

          {/* Live SMTP Tester Form */}
          <form onSubmit={handleTestSmtp} className="space-y-4 border-t border-slate-200 pt-5">
            <h4 className="font-bold text-sm text-slate-800 flex items-center gap-2">
              <Key className="w-4 h-4 text-brand-primary" />
              Test Gmail SMTP Delivery
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Sender Gmail Address *
                </label>
                <input
                  type="email"
                  required
                  value={testUser}
                  onChange={(e) => setTestUser(e.target.value)}
                  placeholder="e.g. your-clinic@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-brand-primary outline-hidden bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Gmail App Password (16 chars) *
                </label>
                <input
                  type="password"
                  required
                  value={testPass}
                  onChange={(e) => setTestPass(e.target.value)}
                  placeholder="xxxx xxxx xxxx xxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:border-brand-primary outline-hidden bg-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 block">
                Receiver Email Address (where alerts should be delivered)
              </label>
              <input
                type="email"
                value={testRecipient}
                onChange={(e) => setTestRecipient(e.target.value)}
                placeholder="e.g. amankumar09876gzp@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-brand-primary outline-hidden bg-white"
              />
            </div>

            {testResult && (
              <div className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 ${
                testResult.success 
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}>
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <a
                href="https://myaccount.google.com/apppasswords"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-brand-primary font-medium hover:underline flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" /> Generate Gmail App Password
              </a>

              <button
                type="submit"
                disabled={sendingTest}
                className="px-5 py-2.5 bg-brand-primary hover:bg-brand-secondary text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {sendingTest ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Testing Connection...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Test Email</span>
                  </>
                )}
              </button>
            </div>
          </form>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>All appointment form submissions will automatically trigger Gmail SMTP emails.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
