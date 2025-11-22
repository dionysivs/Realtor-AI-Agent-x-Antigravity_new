import styles from './MessageBubble.module.css';

export default function MessageBubble({ message }) {
    const isUser = message.role === 'user';

    // Simple link parser for markdown-style links [text](url)
    const renderContent = (text) => {
        const parts = text.split(/(\[.*?\]\(.*?\))/g);
        return parts.map((part, index) => {
            const match = part.match(/\[(.*?)\]\((.*?)\)/);
            if (match) {
                return (
                    <a
                        key={index}
                        href={match[2]}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--primary)', textDecoration: 'underline' }}
                    >
                        {match[1]}
                    </a>
                );
            }
            return part;
        });
    };

    return (
        <div className={`${styles.bubbleContainer} ${isUser ? styles.user : styles.agent}`}>
            <div className={styles.bubble}>
                <div style={{ whiteSpace: 'pre-wrap' }}>
                    {renderContent(message.content)}
                </div>
            </div>
            <span className={styles.timestamp}>
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
        </div>
    );
}
