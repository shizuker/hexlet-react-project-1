import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const services = [
  { name: 'Диагностика', description: 'Проверим ноутбук и скажем, что сломалось.', price: '500 ₽' },
  { name: 'Чистка от пыли', description: 'Очистим систему охлаждения и заменим термопасту.', price: '1 500 ₽' },
  { name: 'Замена клавиатуры', description: 'Подберём и установим клавиатуру для вашей модели.', price: 'от 1 800 ₽' },
];

function App() {
  return (
    <>
      <header>
        <a className="brand" href="#">РемЛаб</a>
        <nav><a href="#services">Услуги</a> <a href="#contacts">Контакты</a></nav>
      </header>
      <main>
        <h1>Ремонт ноутбуков</h1>
        <p>Диагностика, обслуживание и замена деталей.</p>
        <section id="services">
          <h2>Услуги и цены</h2>
          <div className="grid">
            {services.map(service => (
              <article key={service.name}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <strong>{service.price}</strong>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer id="contacts">
        <strong>РемЛаб</strong>
        <span>Пн–Сб, 10:00–19:00</span>
        <a href="mailto:remlab@example.com">remlab@example.com</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
