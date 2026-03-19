import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import App from './App';
import LandingPage from './components/LandingPage';
function Root() {
    const [session, setSession] = useState(null);
    const handleJoin = (roomId, userName) => {
        setSession({ roomId, userName });
    };
    if (!session) {
        return _jsx(LandingPage, { onJoin: handleJoin });
    }
    return _jsx(App, { initialRoomId: session.roomId, initialUserName: session.userName });
}
export default Root;
