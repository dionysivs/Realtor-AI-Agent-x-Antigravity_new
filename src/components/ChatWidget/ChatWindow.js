'use client';

import MessageList from './MessageList';
import InputArea from './InputArea';
import styles from './ChatWindow.module.css';

export default function ChatWindow({ messages, onSendMessage, onClose }) {
    return (
        <div className={styles.windowContainer}>
            <div className={styles.header}>
                <div className={styles.headerInfo}>
                    <div className={styles.avatar}>🏛️</div>
                    <div>
                        <div className={styles.headerTitle}>Prestige Assistant</div>
                        <div className={styles.headerSubtitle}>Always here to help</div>
                    </div>
                </div>
                <button
                    className={styles.closeButton}
                    onClick={onClose}
                    aria-label="Close chat"
                >
                    ×
                </button>
            </div>

            <MessageList messages={messages} />
            <InputArea onSendMessage={onSendMessage} />
        </div>
    );
}
