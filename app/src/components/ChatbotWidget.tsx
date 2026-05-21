import { useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';

const defaultMessages = [
  {
    role: 'bot',
    text: 'Welcome to GNS Concierge. I’m your AI strategist for premium services, portfolio insights, and quick access to expert support.',
  },
];

const quickActions = [
  'Show premium services',
  'Explore flagship projects',
  'Schedule a strategy call',
];

const getBotResponse = (message: string) => {
  const text = message.toLowerCase();

  if (/service|offer|solutions|package/.test(text)) {
    return 'GNS delivers premium software engineering, cloud-native transformation, data analytics, and product strategy. Which area would you like to explore first?';
  }

  if (/portfolio|project|case study|work/.test(text)) {
    return 'Our portfolio highlights fintech platforms, healthtech systems, and enterprise SaaS products. I can share the latest flagship examples if you want.';
  }

  if (/pricing|cost|budget|estimate/.test(text)) {
    return 'Pricing is tailored to scope and delivery speed. For an accurate estimate, I recommend a discovery call where we review your goals and timeline.';
  }

  if (/contact|call|phone|email|reach/.test(text)) {
    return 'You can contact us at +91 9059186584 or hello@gnssoftware.com. I can also connect you with a specialist directly through this chat.';
  }

  if (/support|help|issue|problem/.test(text)) {
    return 'For support, our premium team responds quickly. Tell me the core problem and I’ll direct you to the right expert immediately.';
  }

  return 'I’m here to help with services, portfolio highlights, pricing, or direct contact. Please share a bit more about what you need.';
};

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(defaultMessages);

  const addMessage = (role: 'user' | 'bot', text: string) => {
    setMessages((current) => [...current, { role, text }]);
  };

  const handleSend = (content?: string) => {
    const trimmed = content?.trim() ?? input.trim();
    if (!trimmed) return;

    addMessage('user', trimmed);
    addMessage('bot', getBotResponse(trimmed));
    setInput('');
  };

  const handleQuickAction = (action: string) => {
    addMessage('user', action);
    addMessage('bot', getBotResponse(action));
    setInput('');
  };

  return (
    <div className="fixed right-4 bottom-4 z-[120] flex flex-col items-end">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          setOpen((value) => !value);
        }}
        className="group flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-sky text-navy shadow-[0_20px_60px_rgba(7,201,255,0.22)] transition-transform hover:-translate-y-0.5"
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <X className="h-7 w-7" /> : <MessageSquare className="h-7 w-7" />}
      </button>

      {open ? (
        <div className="mt-3 w-[380px] max-w-full rounded-[32px] border border-slate-text/10 bg-slate-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 border-b border-slate-text/15 px-5 py-4">
            <span className="text-sm font-semibold text-white">GNS</span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
              }}
              className="flex items-center gap-2 rounded-lg bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-slate-200 hover:text-white transition-colors font-medium text-sm"
              aria-label="Close chat window"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 px-4 py-4 text-sm">
            <div className="max-h-64 space-y-3 overflow-y-auto px-1 pb-1 text-sm">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${message.role === 'bot' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[84%] rounded-[26px] px-4 py-3 leading-6 shadow-sm ${
                      message.role === 'bot'
                        ? 'rounded-br-none bg-slate-900 text-slate-100 shadow-slate-950/30'
                        : 'rounded-bl-none bg-gradient-to-r from-cyan to-sky text-navy'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-text/10 px-4 py-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleSend()}
                className="w-full rounded-2xl border border-slate-text/20 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan/50"
                placeholder="Type your message..."
              />
              <button
                type="button"
                onClick={() => handleSend()}
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan to-sky px-4 text-sm font-semibold text-navy shadow-lg shadow-cyan/20 transition hover:brightness-110"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
