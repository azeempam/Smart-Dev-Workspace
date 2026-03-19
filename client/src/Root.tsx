import { useState } from 'react';
import App from './App';
import LandingPage from './components/LandingPage';

function Root() {
  const [session, setSession] = useState<{ roomId: string; userName: string } | null>(null);

  const handleJoin = (roomId: string, userName: string) => {
    setSession({ roomId, userName });
  };

  if (!session) {
    return <LandingPage onJoin={handleJoin} />;
  }

  return <App initialRoomId={session.roomId} initialUserName={session.userName} />;
}

export default Root;
