import { useState, useEffect, useRef, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthProvider';
import axios from 'axios';
import axiosInstance from '../../api/axiosInstance';
import { MessageSquare, X } from 'lucide-react';
import { buildChatbotSystemPrompt } from './chatbotPrompt';
import ChatbotWindow from './ChatbotWindow';

const DEFAULT_MESSAGE = [{ role: 'model', content: "Hi! I'm your AI Financial Advisor. How can I help you today?" }];

const AiChatbot = () => {
    const { user } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    const [transactions, setTransactions] = useState([]);
    const [messages, setMessages] = useState(DEFAULT_MESSAGE);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadedEmail, setLoadedEmail] = useState(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!isOpen || !user?.email) return;
        let isActive = true;
        axiosInstance.get(`/transactions?email=${encodeURIComponent(user.email)}`)
            .then(res => { if (isActive) setTransactions(Array.isArray(res.data) ? res.data : []); })
            .catch(() => {});

        if (loadedEmail !== user.email) {
            axiosInstance.get(`/chats?email=${encodeURIComponent(user.email)}`)
                .then(res => { if (isActive && res.data?.length > 0) setMessages(res.data); })
                .catch(() => {})
                .finally(() => { if (isActive) setLoadedEmail(user.email); });
        }
        return () => { isActive = false; };
    }, [isOpen, user?.email, loadedEmail]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleClearChat = () => {
        setMessages(DEFAULT_MESSAGE);
        if (user?.email) {
            axiosInstance.delete(`/chats?email=${encodeURIComponent(user.email)}`).catch(() => {});
        }
    };

    const handleSend = async (customText) => {
        const rawText = typeof customText === 'string' ? customText : input;
        if (!rawText.trim() || isLoading) return;
        const userText = rawText.trim();
        if (typeof customText !== 'string') setInput('');

        const newMessagesUser = [...messages, { role: 'user', content: userText }];
        setMessages(newMessagesUser);
        setIsLoading(true);
        axiosInstance.post('/chats', { email: user.email, messages: newMessagesUser }).catch(() => {});

        try {
            let latestTransactions = transactions;
            if (latestTransactions.length === 0 && user?.email) {
                const txRes = await axiosInstance.get(`/transactions?email=${encodeURIComponent(user.email)}`).catch(() => ({ data: [] }));
                latestTransactions = Array.isArray(txRes.data) ? txRes.data : [];
                setTransactions(latestTransactions);
            }
            const messagesPayload = [
                { role: 'system', content: buildChatbotSystemPrompt(latestTransactions) },
                ...newMessagesUser.map(m => ({ role: m.role === 'model' ? 'assistant' : 'user', content: m.content }))
            ];
            const response = await axios.post(
                'https://api.groq.com/openai/v1/chat/completions',
                { model: 'openai/gpt-oss-120b', messages: messagesPayload },
                { headers: { 'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`, 'Content-Type': 'application/json' } }
            );
            const rawBotText = response.data.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";
            const botText = rawBotText.replace(/\s*[—–]\s*/g, ', ');
            const newMessagesBot = [...newMessagesUser, { role: 'model', content: botText }];
            setMessages(newMessagesBot);
            axiosInstance.post('/chats', { email: user.email, messages: newMessagesBot }).catch(() => {});
        } catch {
            setMessages(prev => [...prev, { role: 'model', content: "Sorry, I encountered an error. Please make sure you have added your VITE_GROQ_API_KEY in your .env.local file." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {isOpen && <ChatbotWindow messages={messages} isLoading={isLoading} input={input} setInput={setInput} handleSend={handleSend} handleClearChat={handleClearChat} onClose={() => setIsOpen(false)} messagesEndRef={messagesEndRef} />}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 ${isOpen ? 'bg-base-300 text-base-content' : 'bg-linear-to-r from-blue-600 to-cyan-600 text-white'}`}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </button>
        </div>
    );
};

export default AiChatbot;
