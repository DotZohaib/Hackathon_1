import { useState } from 'react';
import './chat.css';
import { knowledgeBase } from '../data/knowledgeBase';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const findBestMatch = (query) => {
    const lowerQuery = query.toLowerCase();
    const keywords = lowerQuery.split(" ").filter(w => w.length > 3); // Filter short words

    let bestMatch = null;
    let maxScore = 0;

    knowledgeBase.forEach(doc => {
      let score = 0;
      // Simple scoring: count keyword occurrences in content
      keywords.forEach(word => {
        const regex = new RegExp(word, "gi");
        const matches = (doc.content.match(regex) || []).length;
        score += matches;
      });

      if (score > maxScore) {
        maxScore = score;
        bestMatch = doc;
      }
    });

    if (maxScore > 0 && bestMatch) {
      // Return a snippet around the first keyword match or the beginning
      // For simplicity, returning the first 500 chars + link
      const snippet = bestMatch.content.substring(0, 500) + "...";
      return `I found something relevant in **${bestMatch.title}**:\n\n${snippet}\n\n[Read more](${bestMatch.path})`;
    }

    return "I couldn't find specific information about that in the textbook. Try asking about 'Quantum Computing' or 'ROS 2'.";
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const currentInput = input;

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // Simulate network delay for "thinking"
    setTimeout(() => {
      const response = findBestMatch(currentInput);
      const botMessage = { sender: "bot", text: response };
      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      <button className="chat-button" onClick={() => setOpen(!open)}>
        <span style={{ fontSize: '20px' }}>🤖</span>
        <span>Quantum AI</span>
      </button>
      {open && (
        <div className="chat-box">
          <div className="chat-header">
            <strong>Quantum AI Assistant</strong>
          </div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.sender}`}>
                <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
              </div>
            ))}
            {loading && (
              <div className="bubble bot">
                <em>Reading textbook...</em>
              </div>
            )}
          </div>
          <div className="chat-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about the textbook..."
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading}>
              {loading ? "..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}





