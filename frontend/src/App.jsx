import { useState } from 'react';
import Navbar from './Navbar.jsx';
import Dashboard from './Dashboard.jsx';
import Login from './Login.jsx';

function App() {

    const [showLogin, setShowLogin] = useState(false);

    return (
        <div>
            <Navbar onUserClick={() => setShowLogin(true)} />

            {showLogin ? (
                <Login onBack={() => setShowLogin(false)} />
            ) : (
                <Dashboard />
            )}
        </div>
    );
}

export default App;
