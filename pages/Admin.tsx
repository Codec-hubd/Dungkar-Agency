import React, { useState, useEffect, useRef } from 'react';
import { loginAdmin, logoutAdmin, subscribeToAuth, subscribeToAllChats, subscribeToMessages, sendMessage } from '../services/firebase';
import { ChatSession, ChatMessage } from '../types';
import { Send, User, LogOut, MessageSquare } from 'lucide-react';

const Admin: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = subscribeToAuth((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return user ? <AdminDashboard user={user} /> : <AdminLogin />;
};

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginAdmin(email, password);
    } catch (err) {
      setError("Failed to login. Check credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-bhutan-accent outline-none"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-bhutan-accent outline-none"
              required 
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button className="w-full py-3 bg-bhutan-dark text-white rounded-lg font-bold hover:bg-black transition-colors">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC<{ user: any }> = ({ user }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [reply, setReply] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Subscribe to Session List
  useEffect(() => {
    const unsubscribe = subscribeToAllChats((data) => {
      setSessions(data as ChatSession[]);
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to active conversation
  useEffect(() => {
    if (!selectedSessionId) return;
    const unsubscribe = subscribeToMessages(selectedSessionId, (msgs) => {
      setMessages(msgs as ChatMessage[]);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    });
    return () => unsubscribe();
  }, [selectedSessionId]);

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSessionId || !reply.trim()) return;
    await sendMessage(selectedSessionId, reply, 'admin');
    setReply('');
  };

  return (
    <div className="h-screen pt-20 bg-gray-100 flex flex-col">
      <div className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
         <h1 className="text-xl font-bold font-serif">Admin Dashboard</h1>
         <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user.email}</span>
            <button onClick={() => logoutAdmin()} className="text-red-600 hover:text-red-800" title="Logout">
                <LogOut size={20} />
            </button>
         </div>
      </div>

      <div className="flex-grow flex overflow-hidden">
        
        {/* Sidebar: Chat List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
          <div className="p-4 border-b border-gray-100 font-semibold text-gray-500 text-sm">Active Conversations</div>
          {sessions.length === 0 && <div className="p-4 text-gray-400 text-sm">No chats yet.</div>}
          {sessions.map(session => (
            <button 
              key={session.id}
              onClick={() => setSelectedSessionId(session.id)}
              className={`p-4 text-left border-b border-gray-100 hover:bg-gray-50 transition-colors ${selectedSessionId === session.id ? 'bg-bhutan-accent/5 border-l-4 border-l-bhutan-accent' : ''}`}
            >
              <div className="flex justify-between mb-1">
                <span className="font-bold text-gray-800 text-sm truncate w-32">Guest ({session.id.slice(0, 5)})</span>
                <span className="text-xs text-gray-400">
                  {session.updatedAt?.seconds ? new Date(session.updatedAt.seconds * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                </span>
              </div>
              <p className="text-xs text-gray-500 truncate">{session.lastMessage}</p>
            </button>
          ))}
        </div>

        {/* Main: Chat View */}
        <div className="flex-grow flex flex-col bg-gray-50">
          {selectedSessionId ? (
            <>
              {/* Messages Area */}
              <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4">
                {messages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`max-w-[70%] p-3 rounded-lg text-sm ${
                      msg.sender === 'admin' 
                        ? 'bg-bhutan-dark text-white self-end' 
                        : 'bg-white border border-gray-200 text-gray-800 self-start'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              
              {/* Input Area */}
              <form onSubmit={handleSendReply} className="p-4 bg-white border-t border-gray-200 flex gap-2">
                <input 
                   type="text" 
                   value={reply}
                   onChange={e => setReply(e.target.value)}
                   className="flex-grow border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-bhutan-accent outline-none"
                   placeholder="Type your reply..."
                />
                <button className="bg-bhutan-accent hover:bg-bhutan-accent/90 text-white px-6 rounded-lg font-medium transition-colors">
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="flex-grow flex items-center justify-center text-gray-400 flex-col gap-4">
               <MessageSquare size={48} className="opacity-20"/>
               <p>Select a conversation to start chatting.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;