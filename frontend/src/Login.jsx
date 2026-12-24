
import { useState } from 'react';
import { UserRound, Lock, Mail } from 'lucide-react';
import './Login.css';

function Login({ onLogin }) {

    const [email, setEmail] = useState('demo@gmail.com');
    const [password, setPassword] = useState('123');

    function handleLogin(event) {
        event.preventDefault();

        if (email === 'demo@gmail.com' && password === '123') {
            onLogin();
        } else {
            alert('Please enter the correct email and password');
        }
    }

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">
                    <UserRound size={30} />
                </div>

                <h2>EquiTrack</h2>

                <p className="login-subtitle">
                    Login
                </p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <div className="login-input">
                        <Mail size={18} />

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>

                    <div className="login-input">
                        <Lock size={18} />

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;
