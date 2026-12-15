import { X, Send, Bot, User, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const SUGGESTED_QUESTIONS = [
    "Where is most of my money going?",
    "Am I overspending in any category?",
    "How can I save more this month?",
    "How is my income vs. expense balance looking?",
];

const ChatbotWindow = ({ messages, isLoading, input, setInput, handleSend, handleClearChat, onClose, messagesEndRef }) => {
    return (
        <div className="absolute bottom-16 right-0 w-[calc(100vw-3rem)] sm:w-[400px] h-[75vh] max-h-[600px] sm:h-[500px] bg-base-100 dark:bg-base-200 border border-base-content/10 dark:border-base-content/20 shadow-2xl rounded-2xl flex flex-col overflow-hidden mb-4 animate-in slide-in-from-bottom-2 fade-in duration-200">
            <div className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-4 flex justify-between items-center shadow-md">
                <div className="flex items-center gap-2">
                    <Bot size={20} />
                    <h3 className="font-bold">AI Financial Advisor</h3>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={handleClearChat} className="hover:bg-white/20 p-1.5 rounded-lg transition" title="Clear History">
                        <Trash2 size={16} />
                    </button>
                    <button onClick={onClose} className="hover:bg-white/20 p-1.5 rounded-lg transition">
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-base-100/50">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' : 'bg-base-300 dark:bg-base-300/50 text-base-content/70'}`}>
                            {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                        </div>
                        <div className={`max-w-[75%] rounded-2xl p-3 text-sm shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-base-200 dark:bg-base-200/50 text-base-content dark:text-base-content/90 border border-base-content/5 rounded-tl-none'}`}>
                            {msg.role === 'user' ? msg.content : (
                                <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-base-300">
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {messages.length === 1 && !isLoading && (
                    <div className="pt-1 space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-base-content/50">Suggested questions</p>
                        <div className="flex flex-wrap gap-1.5">
                            {SUGGESTED_QUESTIONS.map((q) => (
                                <button
                                    key={q}
                                    type="button"
                                    onClick={() => handleSend(q)}
                                    className="text-left text-xs px-3 py-1.5 rounded-lg bg-base-200 dark:bg-base-300/50 border border-base-content/10 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {isLoading && (
                    <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-base-300 flex items-center justify-center shrink-0 text-base-content/70"><Bot size={16} /></div>
                        <div className="bg-base-200 rounded-2xl rounded-tl-none p-4 flex items-center gap-1 shadow-sm">
                            <span className="loading loading-dots loading-sm"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-base-200 dark:bg-base-300/30 border-t border-base-content/10">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Ask about your spending..."
                        className="input input-bordered flex-1 bg-base-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all text-sm"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        disabled={isLoading}
                    />
                    <button onClick={handleSend} disabled={isLoading || !input.trim()} className="btn btn-square bg-blue-600 hover:bg-blue-700 text-white border-none transition-colors rounded-lg">
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatbotWindow;
