import React from 'react';
import './Registerpage.scss';

const Registerpage = () => {
    return (
        <div className="register-page">
            <div className="register-card">
                <div className="register-card__header">
                    <h1>Tạo Tài Khoản Mới</h1>
                    <p>Tham gia cộng đồng Webebook!</p>
                </div>

                <form className="register-form">
                    <label className="register-form__label">
                        Tên đăng nhập
                        <div className="register-form__field">
                            <input type="text" placeholder="Chọn tên đăng nhập" />
                        </div>
                    </label>

                    <label className="register-form__label">
                        Email
                        <div className="register-form__field">
                            <input type="email" placeholder="Nhập địa chỉ email" />
                        </div>
                    </label>

                    <label className="register-form__label">
                        Mật khẩu
                        <div className="register-form__field">
                            <input type="password" placeholder="Tạo mật khẩu (ít nhất 6 ký tự)" />
                            <button className="register-form__ghost-btn" type="button" aria-label="Hiện/ẩn mật khẩu">
                                <svg viewBox="0 0 24 24" role="presentation">
                                    <path d="M12 6c-4.5 0-8.5 3-10 6 1.5 3 5.5 6 10 6s8.5-3 10-6c-1.5-3-5.5-6-10-6Zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                                </svg>
                            </button>
                        </div>
                    </label>

                    <label className="register-form__label">
                        Xác nhận mật khẩu
                        <div className="register-form__field">
                            <input type="password" placeholder="Nhập lại mật khẩu" />
                            <button className="register-form__ghost-btn" type="button" aria-label="Hiện/ẩn mật khẩu">
                                <svg viewBox="0 0 24 24" role="presentation">
                                    <path d="M12 6c-4.5 0-8.5 3-10 6 1.5 3 5.5 6 10 6s8.5-3 10-6c-1.5-3-5.5-6-10-6Zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                                </svg>
                            </button>
                        </div>
                    </label>

                    <button className="register-form__submit" type="submit">Đăng Ký Ngay</button>
                </form>

                <div className="register-card__footer">
                    Đã có tài khoản? <a href="#login">Đăng nhập</a>
                </div>
            </div>
        </div>
    );
};

export default Registerpage;
