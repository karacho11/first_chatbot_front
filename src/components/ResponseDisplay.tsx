interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ResponseDisplayProps {
  messages: Message[];
}

function ResponseDisplay({ messages }: ResponseDisplayProps) {
  if (messages.length === 0) return null;

  return (
    <div className="response">
      {messages.map((message) => (
        <div key={message.id} className={`message ${message.role}`}>
          <p>{message.content}</p>
          <small className="timestamp">
            {message.timestamp.toLocaleTimeString()}
          </small>
        </div>
      ))}
    </div>
  );
}

export default ResponseDisplay;
