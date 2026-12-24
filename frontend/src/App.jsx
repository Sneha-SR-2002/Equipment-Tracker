
import { useState } from 'react';
import Navbar from './Navbar.jsx';
import Dashboard from './Dashboard.jsx';
import Login from './Login.jsx';

function App() {

    // Each browser tab has its own login state
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Open dashboard after successful login
    function handleLogin() {
        setIsLoggedIn(true);
    }

    // Return to login when clicking the human icon
    function handleLogout() {
        setIsLoggedIn(false);
    }

    return (
        <div>

            {!isLoggedIn ? (

                <Login onLogin={handleLogin} />

            ) : (

                <>
                    <Navbar onUserClick={handleLogout} />
                    <Dashboard />
                </>

            )}

        </div>
    );
}

export default App;
