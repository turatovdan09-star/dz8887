function Services() {
  const services = [
    {
      id: 1,
      title: 'Создание сайта',
      description: 'Делаем простой сайт для компании.',
      price: '100 000 тг',
    },
    {
      id: 2,
      title: 'Дизайн',
      description: 'Создаем красивый дизайн страницы.',
      price: '45 000 тг',
    },
    {
      id: 3,
      title: 'Поддержка',
      description: 'Обновляем информацию на сайте.',
      price: '25 000 тг',
    },
  ]

  return (
    <div>
      <h1>Услуги</h1>

      <div className="services-list">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <b>{service.price}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
