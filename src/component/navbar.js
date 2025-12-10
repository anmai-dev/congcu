import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.scss';

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="navbar__content">
                <div className="navbar__brand">
                    <span className="navbar__brand-icon" aria-hidden="true">📖</span>
                    <span className="navbar__brand-name">Webebook</span>
                </div>

                <div className="navbar__search">
                    <div className="navbar__search-box">
                        <span className="navbar__search-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" role="presentation">
                                <circle cx="11" cy="11" r="6" strokeWidth="2" />
                                <line x1="15.5" y1="15.5" x2="20" y2="20" strokeWidth="2" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Tìm kiếm sách, tác giả..."
                            aria-label="Tìm kiếm sách, tác giả"
                        />
                    </div>
                    <button className="navbar__search-btn" type="button">Tìm</button>
                </div>

                <nav className="navbar__links" aria-label="Main navigation">
                    <Link to="/">Trang Chủ</Link>
                    <Link to="/books">Danh Sách Sách</Link>
                    <Link className="navbar__btn navbar__btn--ghost" to="/login">Đăng Nhập</Link>
                    <Link className="navbar__btn navbar__btn--solid" to="/register">Đăng Ký</Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
