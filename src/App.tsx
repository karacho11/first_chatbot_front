import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import SearchBar from "./components/SearchBar";
import ResponseDisplay from "./components/ResponseDisplay";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [initTime, setInitTime] = useState<string | null>(null);

  useEffect(() => {
    // 새로고침 시 최초 시간 저장
    setInitTime(new Date().toISOString());
  }, []);

  // fetchOpenAIResponse: input string과 현재시각을 파라미터로 받아 API 요청
  const fetchOpenAIResponse = async (prompt: string, now: string) => {
    const requestData = {
      prompt,
      model: "gpt-3.5-turbo",
      temperature: 0.7,
      now,
      initTime,
      timestamp: now,
      userName: "user", // 필요시 변경
    };
    console.log("Sending request:", requestData); // 디버깅용
    return axios.post("/openai/chat", requestData);
  };

  const handleSubmit = async () => {
    if (!input.trim()) return;
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setInput("");
    try {
      const now = new Date().toISOString();
      const result = await fetchOpenAIResponse(input, now);
      const aiMessage: Message = {
        id: Date.now() + 2,
        role: "assistant",
        content: result.data.response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now() + 3,
        role: "assistant",
        content: "오류가 발생했습니다: " + (error as Error).message,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>OpenAI Chatbot</h1>
      <ResponseDisplay messages={messages} />
      <SearchBar
        input={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}

export default App;
