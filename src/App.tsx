import { useState } from 'react';
import CourseInfo from './CourseInfo';
import TermsOfService from './TermsOfService';
import Contacts from './Contacts';

function App() {
  const [currentView, setCurrentView] = useState<'course' | 'payment' | 'terms' | 'contacts'>('course');

  const onClick = () => {
    fetch('http://5.35.28.88:4001/api/payment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        value: '10.00',
        orderId: 'orderId',
        userId: 'userId',
      }),
    }).then(res => res.json())
      .then(data => {
        // navigate()
        console.log(data)
        window.open(data?.payment?.confirmation?.confirmation_url)
      })
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'course':
        return <CourseInfo />;
      case 'payment':
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>Оплата курса</h1>
            <p>Цена: 10.00 руб.</p>
            <button onClick={onClick} style={{ padding: '10px 20px', fontSize: '16px' }}>Оплатить / Pay</button>
            <div style={{ marginTop: '20px' }}>
              <p>После оплаты вы получите доступ к обучающим материалам</p>
            </div>
          </div>
        );
      case 'terms':
        return <TermsOfService />;
      case 'contacts':
        return <Contacts />;
      default:
        return <CourseInfo />;
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ backgroundColor: '#2c3e50', color: 'white', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>Курс по ЮKassa</h1>
        <nav>
          <button
            onClick={() => setCurrentView('course')}
            style={{ marginRight: '10px', padding: '8px 15px', cursor: 'pointer' }}
          >
            О курсе
          </button>
          <button
            onClick={() => setCurrentView('payment')}
            style={{ marginRight: '10px', padding: '8px 15px', cursor: 'pointer' }}
          >
            Оплата
          </button>
          <button
            onClick={() => setCurrentView('terms')}
            style={{ marginRight: '10px', padding: '8px 15px', cursor: 'pointer' }}
          >
            Условия
          </button>
          <button
            onClick={() => setCurrentView('contacts')}
            style={{ padding: '8px 15px', cursor: 'pointer' }}
          >
            Контакты
          </button>
        </nav>
      </header>

      <main style={{ minHeight: '500px', padding: '20px' }}>
        {renderCurrentView()}
      </main>

      <footer style={{ backgroundColor: '#ecf0f1', padding: '20px', textAlign: 'center', marginTop: 'auto' }}>
        <p>Это учебный проект, используется только в целях практики с ЮKassa</p>
        <p>This is a training project, used solely for practicing with YooKassa</p>
      </footer>
    </div>
  );
}

export default App
