import React from 'react';
import './Loginpage.scss';

const Loginpage = () => {
    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-card__header">
                    <h1>Đăng Nhập Webebook</h1>
                    <p>Chào mừng bạn trở lại!</p>
                </div>

                <form className="login-form">
                    <label className="login-form__label">
                        Tên đăng nhập / Email / SĐT
                        <div className="login-form__field">
                            <span className="login-form__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" role="presentation">
                                    <path d="M12 12c2.485 0 4.5-2.015 4.5-4.5S14.485 3 12 3 7.5 5.015 7.5 7.5 9.515 12 12 12Zm0 2.25c-3.006 0-6 1.511-6 3.75V20h12v-2c0-2.239-2.994-3.75-6-3.75Z" />
                                </svg>
                            </span>
                            <input type="text" placeholder="Nhập thông tin đăng nhập..." />
                        </div>
                    </label>

                    <label className="login-form__label">
                        Mật khẩu
                        <div className="login-form__field">
                            <span className="login-form__icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" role="presentation">
                                    <path d="M17 10h-1V8a4 4 0 0 0-8 0v2H7a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1ZM9 8a3 3 0 0 1 6 0v2H9V8Zm7 3v7H8v-7h8Z" />
                                </svg>
                            </span>
                            <input type="password" placeholder="Nhập mật khẩu..." />
                            <button className="login-form__ghost-btn" type="button" aria-label="Hiện/ẩn mật khẩu">
                                <svg viewBox="0 0 24 24" role="presentation">
                                    <path d="M12 6c-4.5 0-8.5 3-10 6 1.5 3 5.5 6 10 6s8.5-3 10-6c-1.5-3-5.5-6-10-6Zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                                </svg>
                            </button>
                        </div>
                    </label>

                    <button className="login-form__submit" type="submit">Đăng Nhập</button>
                </form>

                <div className="login-card__footer">
                    <a href="#forgot">Quên mật khẩu?</a>
                    <span>
                        Chưa có tài khoản? <a href="#signup">Đăng ký ngay</a>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Loginpage;
