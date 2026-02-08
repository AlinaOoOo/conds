import React from 'react';

const Services = () => {
    const services = [
        {
            id: 1,
            icon: "🔧",
            title: "Установка кондиционеров",
            description: "Монтаж сплит-систем любой сложности. Подбор оптимального места, профессиональная установка с соблюдением всех норм.",
            price: "от 3 500 ₽"
        },
        {
            id: 2,
            icon: "🧼",
            title: "Чистка и обслуживание",
            description: "Полная чистка внутреннего и внешнего блоков. Заправка хладагентом, дезинфекция, проверка электроники.",
            price: "от 2 000 ₽"
        },
        {
            id: 3,
            icon: "⚡",
            title: "Ремонт кондиционеров",
            description: "Диагностика и ремонт любой сложности. Замена компрессоров, плат управления, вентиляторов и других компонентов.",
            price: "от 1 500 ₽"
        },
        {
            id: 4,
            icon: "🚚",
            title: "Демонтаж и переустановка",
            description: "Аккуратный демонтаж и переустановка кондиционера на новое место с сохранением всех функций системы.",
            price: "от 4 000 ₽"
        }
    ];

    return (
        <section className="services" id="services">
            <h2 className="section-title">Наши услуги</h2>
            <div className="services-grid">
                {services.map(service => (
                    <div className="service-card" key={service.id}>
                        <div className="service-icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <div className="service-price">{service.price}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;