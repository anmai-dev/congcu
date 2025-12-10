import React, { useState } from 'react';
import './Quanlisach.scss';

const Quanlisach = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const books = [
        {
            id: 47,
            cover: 'https://via.placeholder.com/60x80?text=The+Godfather',
            title: 'bố già',
            author: 'Mario Puzo',
            price: '1,000 VNĐ',
            publisher: 'Mario Puzo',
            status: 'Hoàn thành',
        },
        {
            id: 46,
            cover: 'https://via.placeholder.com/60x80?text=Fantasy',
            title: 'Đại Tượng Vô Hình',
            author: 'Mộng Tiên Giới',
            price: '199,000 VNĐ',
            publisher: 'NXB Hội An',
            status: 'Đang cập nhật',
        },
        {
            id: 45,
            cover: 'https://via.placeholder.com/60x80?text=Anime',
            title: 'Đại Quản Gia Là Ma Hoàng',
            author: 'Gia Luân',
            price: '59,000 VNĐ',
            publisher: 'NXB Hà Nội',
            status: 'Đang cập nhật',
        },
        {
            id: 42,
            cover: 'https://via.placeholder.com/60x80?text=Mushoku',
            title: 'Mushoku Tensei - Isekai Ittara Honki Dasu',
            author: 'Rifujin na Magonote Họa sĩ: Shirotaka',
            price: '160,000 VNĐ',
            publisher: 'docln',
            status: 'Hoàn thành',
        },
    ];

    const handleSearch = () => {
        // Handle search logic
        console.log('Searching for:', searchQuery);
    };

    const handleClearFilter = () => {
        setSearchQuery('');
        setStatusFilter('all');
    };

    const handleEdit = (bookId) => {
        // Handle edit logic
        console.log('Editing book:', bookId);
    };

    const handleDelete = (bookId) => {
        // Handle delete logic
        console.log('Deleting book:', bookId);
    };

    const getStatusClass = (status) => {
        return status === 'Hoàn thành' ? 'status-badge--completed' : 'status-badge--updating';
    };

    return (
        <div className="book-management">
            <div className="book-management__header">
                <div className="book-management__breadcrumb">&gt; Quản Lý Sách</div>
                <div className="book-management__title-bar">
                    <h1 className="book-management__title">Quản Lý Sách</h1>
                    <button className="book-management__add-btn">Thêm Sách Mới</button>
                </div>
            </div>

            <div className="book-management__container">
                {/* Search and Filter Section */}
                <div className="filter-section">
                    <div className="filter-section__content">
                        <div className="filter-section__search">
                            <input
                                type="text"
                                className="filter-section__input"
                                placeholder="Tìm kiếm (Tên sách, Tác giả)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="filter-section__status">
                            <select
                                className="filter-section__select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">-- Tất cả Trạng thái --</option>
                                <option value="completed">Hoàn thành</option>
                                <option value="updating">Đang cập nhật</option>
                            </select>
                        </div>
                        <div className="filter-section__actions">
                            <button
                                className="filter-section__btn filter-section__btn--primary"
                                onClick={handleSearch}
                            >
                                Lọc / Tìm
                            </button>
                            <button
                                className="filter-section__btn filter-section__btn--secondary"
                                onClick={handleClearFilter}
                            >
                                Bỏ lọc
                            </button>
                        </div>
                    </div>
                </div>

                {/* Book List Table */}
                <div className="book-table">
                    <table className="book-table__table">
                        <thead className="book-table__head">
                            <tr>
                                <th>ID</th>
                                <th>ẢNH BÌA</th>
                                <th>TÊN SÁCH</th>
                                <th>TÁC GIẢ</th>
                                <th>GIÁ</th>
                                <th>NXB</th>
                                <th>TRẠNG THÁI ND</th>
                                <th>HÀNH ĐỘNG</th>
                            </tr>
                        </thead>
                        <tbody className="book-table__body">
                            {books.map((book) => (
                                <tr key={book.id} className="book-table__row">
                                    <td className="book-table__id">{book.id}</td>
                                    <td className="book-table__cover">
                                        <img src={book.cover} alt={book.title} />
                                    </td>
                                    <td className="book-table__title">{book.title}</td>
                                    <td className="book-table__author">{book.author}</td>
                                    <td className="book-table__price">{book.price}</td>
                                    <td className="book-table__publisher">{book.publisher}</td>
                                    <td className="book-table__status">
                                        <span
                                            className={`status-badge ${getStatusClass(book.status)}`}
                                        >
                                            {book.status}
                                        </span>
                                    </td>
                                    <td className="book-table__actions">
                                        <button
                                            className="book-table__action-btn book-table__action-btn--edit"
                                            onClick={() => handleEdit(book.id)}
                                            title="Chỉnh sửa"
                                        >
                                            <svg
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>
                                        <button
                                            className="book-table__action-btn book-table__action-btn--delete"
                                            onClick={() => handleDelete(book.id)}
                                            title="Xóa"
                                        >
                                            <svg
                                                width="16"
                                                height="16"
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
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Quanlisach;

