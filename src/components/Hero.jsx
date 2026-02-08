import React from 'react';

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero-content">
                <h2>Идеальная прохлада <span>22°C</span> в вашем доме</h2>
                <p>Профессиональная установка и обслуживание кондиционеров в Краснодаре. Работаем с 2015 года. Гарантия на все работы 2 года.</p>
                <p>Сейчас в Краснодаре <span className="highlight">+32°C</span>, а в вашей квартире будет комфортные <span className="highlight">22°C</span> уже через 2 часа после заявки!</p>
            </div>
        </section>
    );
};

export default Hero;