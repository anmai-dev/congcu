import React from 'react';
import './Search.scss';

const Search = ({ searchQuery = 'thích nhất hạnh' }) => {
    const searchResults = [
        {
            title: 'đường xưa mây trắng',
            author: 'Thiền sư Thích Nhất Hạnh',
            price: '327,000 VNĐ',
            cover: 'https://via.placeholder.com/200x300?text=Book+Cover',
        },
        {
            title: 'Không diệt không sinh đừng sợ đời',
            author: 'Thiền sư Thích Nhất Hạnh',
            price: '499,000 VNĐ',
            cover: 'https://via.placeholder.com/200x300?text=Book+Cover',
        },
    ];

    return (
        <section className="search-results">
            <div className="search-results__container">
                <h1 className="search-results__heading">
                    Kết Quả Tìm Kiếm cho: "{searchQuery}"
                </h1>
                <p className="search-results__count">
                    Tìm thấy {searchResults.length} kết quả
                </p>

                <div className="search-results__grid">
                    {searchResults.map((book, idx) => (
                        <article className="search-book-card" key={idx}>
                            <div className="search-book-card__cover">
                                <a href="#" className="search-book-card__cover-link">
                                    <img src={book.cover} alt={`bìa sách ${book.title}`} />
                                </a>
                            </div>
                            <div className="search-book-card__body">
                                <h3 className="search-book-card__title">{book.title}</h3>
                                <p className="search-book-card__author">
                                    Tác giả: {book.author}
                                </p>
                                <p className="search-book-card__price">{book.price}</p>
                                <button className="search-book-card__btn">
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
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <path d="m21 21-4.35-4.35"></path>
                                    </svg>
                                    Xem chi tiết
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Search;

