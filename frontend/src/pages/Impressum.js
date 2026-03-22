import React from 'react';
import './Legal.css';

function Impressum() {
  return (
    <div className="legal-page">
      <div className="legal-content">
        <h1>Impressum (Реквізити)</h1>

        <section>
          <h2>Інформація про сервіс відповідно до § 5 TMG та § 7 абз. 1 MMStV</h2>
          
          <h3>Оператор</h3>
          <p>
            UkrMarket<br/>
            для українців у Німеччині
          </p>

          <h3>Адреса</h3>
          <p>
            To be added<br/>
            Berlin / München / Cologne<br/>
            Deutschland
          </p>

          <h3>Контакти</h3>
          <p>
            Телефон: +49 (0) XXX XXXXXXXXX<br/>
            Email: info@ukrmarket.de<br/>
            Веб-сайт: www.ukrmarket.de
          </p>

          <h3>Відповідальна особа редакції</h3>
          <p>
            UkrMarket Team<br/>
            info@ukrmarket.de
          </p>
        </section>

        <section>
          <h2>Реєстраційна інформація</h2>
          <p>
            Реєстраційний номер (Handelsregister): To be added<br/>
            VAT ID (Umsatzsteuer-ID): To be added<br/>
            Tax ID (Steuernummer): To be added
          </p>
        </section>

        <section>
          <h2>Право користування</h2>
          <p>
            Весь матеріал на цьому вебсайті захищений авторськими правами. Без дозволу неприпустимо 
            копіювати, розповсюджувати або передавати цей матеріал.
          </p>
        </section>

        <section>
          <h2>Правовий статус</h2>
          <p>
            Ми намагаємося надати коректну та актуальну інформацію на нашому веб-сайті. Однак ми 
            не гарантуємо повноту, правильність чи актуальність інформації. Ми не несемо 
            відповідальності за будь-які збитки, які можуть випливати з використання інформації 
            на цьому веб-сайті.
          </p>
        </section>

        <section>
          <h2>Посилання на інші веб-сайти</h2>
          <p>
            Наш веб-сайт може містити посилання на веб-сайти третіх осіб. Ми не несемо 
            відповідальності за вміст цих веб-сайтів. Відвідувачі цих веб-сайтів займають це 
            на власний ризик.
          </p>
        </section>

        <section>
          <h2>Авторське право</h2>
          <p>
            © 2024 UkrMarket. Усі права захищені.
          </p>
        </section>

        <section>
          <h2>Право користувача</h2>
          <p>
            <strong>Вибір закону:</strong> Це визначення відповідає німецькому праву та праву ЄС.<br/>
            <strong>Юрисдикція:</strong> Місцеві суди Берліна мають юрисдикцію.
          </p>
        </section>

        <section>
          <h2>Більш детальна інформація</h2>
          <p>
            За додатковою інформацією звертайтеся до:<br/>
            Email: legal@ukrmarket.de
          </p>
        </section>
      </div>
    </div>
  );
}

export default Impressum;
