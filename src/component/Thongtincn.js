import React, { useState } from 'react';
import './Thongtincn.scss';

const Thongtincn = () => {
    const [formData, setFormData] = useState({
        fullName: 'Mai Văn An',
        username: 'maivanan',
        email: 'maivanan@gmail.com',
        phone: '+84 12345678',
        address: 'Số 1, Đường A, Quận B, TP. HCM',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSave = () => {
        // Handle save logic
        console.log('Saving changes:', formData);
    };

    const handleCancel = () => {
        // Handle cancel logic - reset form
        setFormData({
            fullName: 'Nguyễn Văn A',
            username: 'nguyenvana',
            email: 'a@gmail.com',
            phone: '+84 12345678',
            address: 'Số 1, Đường A, Quận B, TP. HCM',
        });
    };

    const recentOrders = [
        {
            id: 1,
            image: 'https://via.placeholder.com/60x60?text=Book',
            title: 'Đường xưa mây trắng',
            date: '15/12/2024',
            status: 'Đã giao',
        },
        {
            id: 2,
            image: 'https://via.placeholder.com/60x60?text=Book',
            title: 'Không diệt không sinh',
            date: '10/12/2024',
            status: 'Đang giao',
        },
    ];

    return (
        <div className="account-info">
            <div className="account-info__header">
                <div className="account-info__header-content">
                    <div className="account-info__header-text">
                        <h1>Thông Tin Tài Khoản</h1>
                        <p>Quản lý hồ sơ, địa chỉ và đơn hàng của bạn</p>
                    </div>
                    <button className="account-info__export-btn">Xuất hồ sơ</button>
                </div>
            </div>

            <div className="account-info__container">
                <div className="account-info__main">
                    {/* Left Column - Profile Summary */}
                    <aside className="account-info__sidebar">
                        <div className="profile-card">
                            <div className="profile-card__avatar">
                                <img
                                    src="https://via.placeholder.com/120x120?text=Avatar"
                                    alt="Profile"
                                />
                            </div>
                            <h2 className="profile-card__name">mai văn an</h2>
                            <p className="profile-card__username">@anmai2004</p>
                            <div className="profile-card__badges">
                                <span className="profile-card__badge">3 Đơn</span>
                                <span className="profile-card__badge">+84 839592579</span>
                            </div>
                            <div className="profile-card__actions">
                                <button className="profile-card__btn profile-card__btn--primary">
                                    Chỉnh sửa
                                </button>
                                <button className="profile-card__btn profile-card__btn--secondary">
                                    Đăng xuất
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Column - Main Details */}
                    <main className="account-info__content">
                        <div className="details-card">
                            {/* Personal Details Section */}
                            <section className="details-section">
                                <h2 className="details-section__title">Chi tiết cá nhân</h2>
                                <form className="details-form">
                                    <div className="details-form__row">
                                        <div className="details-form__field">
                                            <label htmlFor="fullName">Họ & tên</label>
                                            <input
                                                type="text"
                                                id="fullName"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="details-form__field">
                                            <label htmlFor="username">Tên đăng nhập</label>
                                            <input
                                                type="text"
                                                id="username"
                                                name="username"
                                                value={formData.username}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="details-form__row">
                                        <div className="details-form__field">
                                            <label htmlFor="email">Email</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="details-form__field">
                                            <label htmlFor="phone">Số điện thoại</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="details-form__field details-form__field--full">
                                        <label htmlFor="address">Địa chỉ</label>
                                        <textarea
                                            id="address"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            rows="3"
                                        />
                                    </div>
                                    <div className="details-form__actions">
                                        <button
                                            type="button"
                                            className="details-form__btn details-form__btn--primary"
                                            onClick={handleSave}
                                        >
                                            Lưu thay đổi
                                        </button>
                                        <button
                                            type="button"
                                            className="details-form__btn details-form__btn--secondary"
                                            onClick={handleCancel}
                                        >
                                            Hủy
                                        </button>
                                    </div>
                                </form>
                            </section>

                            {/* Recent Orders Section */}
                            <section className="details-section">
                                <h2 className="details-section__title">Đơn hàng gần đây</h2>
                                <div className="orders-list">
                                    {recentOrders.map((order) => (
                                        <div key={order.id} className="order-item">
                                            <div className="order-item__image">
                                                <img src={order.image} alt={order.title} />
                                            </div>
                                            <div className="order-item__info">
                                                <h3 className="order-item__title">{order.title}</h3>
                                                <p className="order-item__meta">
                                                    {order.date} • {order.status}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Thongtincn;

