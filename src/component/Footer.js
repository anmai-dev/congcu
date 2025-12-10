import React from 'react';
import './Footer.scss';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__content">
                <p className="footer__text">
                    © 2025 Webebook. Phát triển bởi [Lâm Chu Bảo Toàn].
                </p>
                <div className="footer__links" aria-label="Footer links">
                    <a href="#about">Về Chúng Tôi</a>
                    <span className="footer__divider" aria-hidden="true">|</span>
                    <a href="#contact">Liên Hệ</a>
                    <span className="footer__divider" aria-hidden="true">|</span>
                    <a href="#terms">Điều Khoản Dịch Vụ</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
