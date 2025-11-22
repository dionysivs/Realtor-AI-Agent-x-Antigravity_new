'use client';

import { useState } from 'react';
import styles from './InputArea.module.css';

export default function InputArea({ onSendMessage, disabled }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    return (
        <form className={styles.inputContainer} onSubmit={handleSubmit}>
            <input
                type="text"
                className={styles.input}
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={disabled}
            />
            <button
                type="submit"
                className={styles.sendButton}
                disabled={!input.trim() || disabled}
                aria-label="Send message"
            >
                ➤
            </button>
        </form>
    );
}
