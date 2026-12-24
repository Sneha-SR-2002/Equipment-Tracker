import { useState } from 'react';
import { Menu, LayoutDashboard, Settings,UserRound } from 'lucide-react';
import './Navbar.css';

function Navbar({ onUserClick }) {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-left">
                <button
                    className="menu-button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu />
                </button>

                {isMenuOpen && (
                    <div className="menu-items">
                        <LayoutDashboard />
                        <Settings />
                    </div>
                )}

            </div>

            <h1 className="navbar-title">EquiTrack</h1>

            <div className="nav-right">
                <button onClick={onUserClick} className="user-button">
                    <UserRound className="user-icon" />
                </button>
            </div>

        </nav>
    );
}

export default Navbar;
