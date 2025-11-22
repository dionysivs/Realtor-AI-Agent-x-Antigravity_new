'use client';

import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import styles from './MessageList.module.css';

export default function MessageList({ messages }) {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className={styles.listContainer}>
            {messages.map((msg, index) => (
                <MessageBubble key={index} message={msg} />
            ))}
            <div ref={bottomRef} />
        </div>
    );
}
