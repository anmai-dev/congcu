import React, { useState } from 'react';
import './Giohang.scss';

const Giohang = () => {
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: 'DÁM NGHĨ LỚN',
            price: 325000,
            cover: 'https://via.placeholder.com/80x100?text=DÁM+NGHĨ+LỚN',
            selected: false,
        },
        {
            id: 2,
            name: 'ĐẮC NHÂN TÂM',
            price: 500000,
            cover: 'https://via.placeholder.com/80x100?text=ĐẮC+NHÂN+TÂM',
            selected: false,
        },
    ]);

    const handleSelectItem = (id) => {
        setCartItems((items) =>
            items.map((item) =>
                item.id === id ? { ...item, selected: !item.selected } : item
            )
        );
    };

    const handleSelectAll = () => {
        const allSelected = cartItems.every((item) => item.selected);
        setCartItems((items) =>
            items.map((item) => ({ ...item, selected: !allSelected }))
        );
    };

    const handleDelete = (id) => {
        setCartItems((items) => items.filter((item) => item.id !== id));
    };

    const selectedCount = cartItems.filter((item) => item.selected).length;
    const total = cartItems
        .filter((item) => item.selected)
        .reduce((sum, item) => sum + item.price, 0);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN').format(price);
    };

    return (
        <div className="cart-page">
            <div className="cart-page__container">
                <h1 className="cart-page__title">Giỏ Hàng Của Bạn</h1>

                <div className="cart-table">
                    <table className="cart-table__table">
                        <thead className="cart-table__head">
                            <tr>
                                <th>
                                    <input
                                        type="checkbox"
                                        checked={
                                            cartItems.length > 0 &&
                                            cartItems.every((item) => item.selected)
                                        }
                                        onChange={handleSelectAll}
                                        className="cart-table__checkbox"
                                    />
                                </th>
                                <th>Ảnh Bìa</th>
                                <th>Tên Sách</th>
                                <th>Giá Sách (VNĐ)</th>
                                <th>Xóa</th>
                            </tr>
                        </thead>
                        <tbody className="cart-table__body">
                            {cartItems.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="cart-table__empty">
                                        Giỏ hàng của bạn đang trống
                                    </td>
                                </tr>
                            ) : (
                                cartItems.map((item) => (
                                    <tr key={item.id} className="cart-table__row">
                                        <td>
                                            <input
                                                type="checkbox"
                                                checked={item.selected}
                                                onChange={() => handleSelectItem(item.id)}
                                                className="cart-table__checkbox"
                                            />
                                        </td>
                                        <td className="cart-table__cover">
                                            <img src={item.cover} alt={item.name} />
                                        </td>
                                        <td className="cart-table__name">{item.name}</td>
                                        <td className="cart-table__price">
                                            {formatPrice(item.price)} VNĐ
                                        </td>
                                        <td className="cart-table__delete">
                                            <button
                                                className="cart-table__delete-btn"
                                                onClick={() => handleDelete(item.id)}
                                                title="Xóa sản phẩm"
                                            >
                                                <svg
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <polyline points="3 6 5 6 21 6"></polyline>
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="cart-summary">
                    <div className="cart-summary__total">
                        Tổng cộng ({selectedCount} chọn):{' '}
                        <span className="cart-summary__total-amount">
                            {formatPrice(total)} VNĐ
                        </span>
                    </div>
                    <button
                        className="cart-summary__checkout-btn"
                        disabled={selectedCount === 0}
                    >
                        Tiến Hành Thanh Toán
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Giohang;

