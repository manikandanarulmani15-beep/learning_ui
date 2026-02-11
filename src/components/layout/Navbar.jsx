import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, User, Menu, LogOut, LogIn } from 'lucide-react';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon">
                        <BookOpen size={24} />
                    </div>
                    <span className="logo-text">Lumina</span>
                </Link>

                <nav className={`navbar-nav ${isMenuOpen ? 'open' : ''}`}>
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Browse
                    </Link>
                    <Link
                        to="/my-learning"
                        className={`nav-link ${location.pathname === '/my-learning' ? 'active' : ''}`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        My Learning
                    </Link>
                </nav>

                <div className="navbar-actions">
                    <Button
                        variant="ghost"
                        size="small"
                        className="mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Menu size={20} />
                    </Button>

                    {user ? (
                        <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span className="user-name" style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)' }}>
                                {user.name}
                            </span>
                            <Button
                                variant="secondary"
                                size="small"
                                className="profile-btn"
                                onClick={logout}
                            >
                                <LogOut size={16} />
                                <span>Logout</span>
                            </Button>
                        </div>
                    ) : (
                        <Link to="/login">
                            <Button variant="primary" size="small">
                                <LogIn size={16} />
                                <span>Sign In</span>
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
