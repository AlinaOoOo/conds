import React from 'react';

const Header = () => {
    return (
        <header>
            <div className="logo">
                <div className="logo-icon">❄️</div>
                <div className="logo-text">
                    <h1>Прохлада 22°C</h1>
                    <p>Установка и обслуживание кондиционеров в Краснодаре</p>
                </div>
            </div>
            <nav>
                <ul>
                    <li><a href="#services">Услуги</a></li>
                    <li><a href="#masters">Мастера</a></li>
                    <li><a href="#contact">Контакты</a></li>
                </ul>
            </nav>
            <div className="phone">+7 (861) 205-22-22</div>
        </header>
    );
};

export default Header;