import React from 'react';
import './ListBooks.scss';

const books = [
    {
        title: 'Shitsurenshita node Vtuber Hajimetara...',
        author: 'Rie (凛愛), Nito Rin',
        price: '85,000 VND',
        cover: 'https://tse1.mm.bing.net/th/id/OIP.6ecGbffhdIUgYxLF6SxvDwHaJ4?w=4284&h=5712&rs=1&pid=ImgDetMain&o=7&rm=3',
    },
    {
        title: 'Đắc Nhân Tâm',
        author: 'Dale Carnegie',
        price: '500,000 VND',
        cover: 'https://tse1.mm.bing.net/th/id/OIP.GOJYMeXi7l5MX80ERnTHSwHaLO?rs=1&pid=ImgDetMain&o=7&rm=3',
    },
    {
        title: 'Dược sư tự sự',
        author: 'Hyūga Natsu',
        price: '150,000 VND',
        cover: 'https://images.vietnamtourism.gov.vn/vn/images/2014/AnhTITC/VNtouristguidebook.jpg',
    },
    {
        title: 'Dám Nghĩ Lớn',
        author: 'David J. Schwartz. Ph.D',
        price: '325,000 VND',
        cover: 'https://i.pinimg.com/originals/1d/b2/8e/1db28ecc72e28c876a2a86ab676bc713.jpg',
    },
    {
        title: 'Đừng Bao Giờ Từ Bỏ Giấc Mơ',
        author: 'Nguyễn Hữu Trí (TEDx)',
        price: '300,000 VND',
        cover: 'https://haycafe.vn/wp-content/uploads/2022/03/Anh-sach-va-co-giao.jpg',
    },


];

const ListBooks = () => {
    return (
        <section className="list-books">
            <div className="list-books__header">
                <span className="list-books__icon" aria-hidden="true">⭐</span>
                <h2>Sách Nổi Bật</h2>
            </div>

            <div className="list-books__grid">
                {books.map((book, idx) => (
                    <article className="book-card" key={idx}>
                        <div className="book-card__cover">
                            <img src={book.cover} alt={book.title} loading="lazy" />
                        </div>
                        <div className="book-card__body">
                            <h3 title={book.title}>{book.title}</h3>
                            <p className="book-card__author">{book.author}</p>
                            <p className="book-card__price">{book.price}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default ListBooks;
