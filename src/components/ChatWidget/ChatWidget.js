'use client';

import { useState, useRef, useEffect } from 'react';
import ChatWindow from './ChatWindow';
import styles from './ChatWidget.module.css';
import { AgentLogic } from '../../lib/agent/agentLogic';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'agent', content: 'Welcome to Prestige Realty. I am your AI concierge. Are you looking to buy, sell, or rent a property in Toronto today?', timestamp: new Date().toISOString() }
    ]);

    const agentRef = useRef(new AgentLogic());

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const handleSendMessage = async (content) => {
        // Add user message
        const userMsg = { role: 'user', content, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, userMsg]);

        // Get agent response
        // Simulate network delay for realism
        setTimeout(() => {
            const response = agentRef.current.process(content);
            setMessages(prev => [...prev, {
                role: 'agent',
                content: response,
                timestamp: new Date().toISOString()
            }]);
        }, 800);
    };

    return (
        <div className={styles.widgetContainer}>
            {isOpen && (
                <div className={styles.chatWindow}>
                    <ChatWindow
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        onClose={() => setIsOpen(false)}
                    />
                </div>
            )}

            <button
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close chat" : "Open chat"}
            >
                {isOpen ? '✕' : '💬'}
            </button>
        </div>
    );
}
