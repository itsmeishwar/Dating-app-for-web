import './MessagesScreen.css';

interface MessagesScreenProps {
    onBack: () => void;
    darkMode: boolean;
}

const mockMessages = [
    {
        id: 1,
        name: 'Emma',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        lastMessage: 'Hey! How are you doing? 😊',
        time: '2m ago',
        unread: 2,
        online: true
    },
    {
        id: 2,
        name: 'Sophia',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
        lastMessage: 'That sounds amazing! Let\'s do it',
        time: '1h ago',
        unread: 1,
        online: true
    },
    {
        id: 3,
        name: 'Olivia',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop',
        lastMessage: 'Thanks for the recommendation!',
        time: '3h ago',
        unread: 0,
        online: false
    }
];

const MessagesScreen = ({ onBack, darkMode }: MessagesScreenProps) => {
    return (
        <div className="messages-screen">
            {/* Header */}
            <header className="messages-header">
                <button className="back-btn-simple" onClick={onBack}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="messages-title">Messages</h1>
                <button className="icon-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                    </svg>
                </button>
            </header>

            {/* Messages List */}
            <div className="messages-list">
                {mockMessages.map((message) => (
                    <div key={message.id} className="message-item">
                        <div className="message-avatar-container">
                            <img src={message.avatar} alt={message.name} className="message-avatar" />
                            {message.online && <span className="online-indicator"></span>}
                        </div>

                        <div className="message-content">
                            <div className="message-header">
                                <h3 className="message-name">{message.name}</h3>
                                <span className="message-time">{message.time}</span>
                            </div>
                            <p className="message-text">{message.lastMessage}</p>
                        </div>

                        {message.unread > 0 && (
                            <span className="unread-badge">{message.unread}</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MessagesScreen;
