import React, { useState } from 'react';

const ContactForm = ({ onFormSubmit, formSubmitted }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Форма отправлена:', formData);
        // Здесь обычно отправка данных на сервер
        onFormSubmit();
        setFormData({
            name: '',
            phone: '',
            service: '',
            message: ''
        });
    };

    return (
        <section className="contact" id="contact">
            <h2 className="section-title">Оставьте заявку</h2>
            <div className="contact-container">
                <div className="contact-info">
                    <h3>Контакты</h3>
                    <div className="contact-detail">
                        <div className="detail-icon">📍</div>
                        <p>г. Краснодар, ул. Красная, 100</p>
                    </div>
                    <div className="contact-detail">
                        <div className="detail-icon">📞</div>
                        <p>+7 (861) 205-22-22</p>
                    </div>
                    <div className="contact-detail">
                        <div className="detail-icon">⏰</div>
                        <p>Ежедневно с 8:00 до 22:00</p>
                    </div>
                    <div className="contact-detail">
                        <div className="detail-icon">✉️</div>
                        <p>prohlada22@mail.ru</p>
                    </div>
                    <div className="contact-detail">
                        <div className="detail-icon">💬</div>
                        <p>Ответим на все вопросы в WhatsApp</p>
                    </div>
                </div>

                <div className="contact-form">
                    <h3>Заказать услугу</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Ваше имя</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Номер телефона</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="service">Услуга</label>
                            <select
                                id="service"
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Выберите услугу</option>
                                <option value="installation">Установка кондиционера</option>
                                <option value="cleaning">Чистка и обслуживание</option>
                                <option value="repair">Ремонт кондиционера</option>
                                <option value="reinstallation">Демонтаж и переустановка</option>
                                <option value="consultation">Консультация</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Дополнительная информация</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Модель кондиционера, особенности помещения и т.д."
                            ></textarea>
                        </div>
                        <button type="submit" className="submit-btn">
                            Заказать звонок мастера
                        </button>

                        {formSubmitted && (
                            <div className="success-message">
                                Спасибо! Ваша заявка принята. Мы свяжемся с вами в течение 15 минут.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;