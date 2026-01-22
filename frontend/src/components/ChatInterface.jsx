import React, { useState } from 'react';
import { Send } from 'lucide-react';

const ChatInterface = ({ onSend, disabled }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSend(input);
            setInput('');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ padding: '20px', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ position: 'relative' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g., Pay 0.1 USDC to the Marketing Vendor"
                    disabled={disabled}
                    style={{
                        width: '100%',
                        backgroundColor: 'var(--root-bg)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        padding: '16px 20px',
                        paddingRight: '50px',
                        color: 'var(--text-primary)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1rem',
                        outline: 'none',
                        boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)',
                        transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => {
                        e.target.style.borderColor = 'var(--primary)';
                        e.target.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.1)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = 'var(--border-color)';
                        e.target.style.boxShadow = 'inset 0 2px 10px rgba(0,0,0,0.5)';
                    }}
                />
                <button
                    type="button"
                    id="mic-btn"
                    onClick={() => {
                        const btn = document.getElementById('mic-btn');
                        if (!('webkitSpeechRecognition' in window)) {
                            alert("Voice not supported in this browser. Try Chrome!");
                            return;
                        }

                        const recognition = new window.webkitSpeechRecognition();
                        recognition.lang = 'en-US';
                        recognition.continuous = false;
                        recognition.interimResults = false;

                        btn.classList.add('pulse-animation');

                        recognition.onresult = (event) => {
                            const transcript = event.results[0][0].transcript;
                            setInput(transcript);
                            btn.classList.remove('pulse-animation');
                        };

                        recognition.onerror = (event) => {
                            console.error("Voice Error:", event.error);
                            btn.classList.remove('pulse-animation');
                        };

                        recognition.onend = () => {
                            btn.classList.remove('pulse-animation');
                        };

                        recognition.start();
                    }}
                    style={{
                        position: 'absolute',
                        right: '50px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        fontSize: '1.2rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}
                    title="Voice Command"
                >
                    🎤
                </button>
                <button
                    type="submit"
                    disabled={disabled || !input.trim()}
                    style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: disabled ? 'var(--text-secondary)' : 'var(--primary)',
                        cursor: disabled ? 'default' : 'pointer'
                    }}
                >
                    <Send size={18} />
                </button>
            </div>
        </form>
    );
};

export default ChatInterface;
