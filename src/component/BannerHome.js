import React from 'react';
import './BannerHome.scss';

const BannerHome = () => {
    return (
        <section className="banner-home">
            <div className="banner-home__card">
                <div className="banner-home__content">
                    <h1>Khám Phá Thế Giới Sách Điện Tử</h1>
                    <p>
                        Hàng ngàn đầu sách thuộc mọi thể loại đang chờ bạn khám phá.
                        Đọc mọi lúc, mọi nơi.
                    </p>
                    <button className="banner-home__cta" type="button">
                        <span className="banner-home__cta-icon" aria-hidden="true">📚</span>
                        <span>Xem Tất Cả Sách</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BannerHome;
