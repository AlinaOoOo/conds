import React from 'react';

const Masters = () => {
    const masters = [
        {
            id: 1,
            name: "Александр Волков",
            specialty: "Специалист по установке",
            experience: "Опыт работы 8 лет. Установил более 500 кондиционеров.",
            phone: "+7 (988) 123-45-67"
        },
        {
            id: 2,
            name: "Ирина Семенова",
            specialty: "Техник по обслуживанию",
            experience: "Опыт работы 6 лет. Специалист по чистке и заправке.",
            phone: "+7 (988) 234-56-78"
        },
        {
            id: 3,
            name: "Дмитрий Козлов",
            specialty: "Мастер по ремонту",
            experience: "Опыт работы 10 лет. Ремонтирует любые модели кондиционеров.",
            phone: "+7 (988) 345-67-89"
        },
        {
            id: 4,
            name: "Михаил Петров",
            specialty: "Монтажник-наладчик",
            experience: "Опыт работы 7 лет. Специализируется на коммерческих системах.",
            phone: "+7 (988) 456-78-90"
        }
    ];

    const handleContactClick = (phone) => {
        window.location.href = `tel:${phone}`;
    };

    return (
        <section className="masters" id="masters">
            <h2 className="section-title">Наша команда</h2>
            <div className="masters-grid">
                {masters.map(master => (
                    <div className="master-card" key={master.id}>
                        <div className="master-photo">
                            <span>👨‍🔧</span>
                        </div>
                        <div className="master-info">
                            <h3>{master.name}</h3>
                            <div className="master-specialty">{master.specialty}</div>
                            <div className="master-experience">{master.experience}</div>
                            <div className="master-contacts">
                                <div className="contact-icon" onClick={() => handleContactClick(master.phone)} title="Позвонить">
                                    📞
                                </div>
                                <div className="contact-icon" title="Написать в WhatsApp" onClick={() => window.open(`https://wa.me/${master.phone.replace(/\D/g, '')}`, '_blank')}>
                                    💬
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Masters;