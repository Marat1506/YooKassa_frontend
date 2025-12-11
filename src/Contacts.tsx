import React from 'react';

const Contacts = () => {
    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h1>Контактная информация</h1>

            <h2>Контакты</h2>
            <p><strong>Email:</strong> maratmirzabalaev@gmail.com</p>
            <p><strong>Телефон:</strong> +7 (928) 549-30-69</p>
            

            <h2>Реквизиты</h2>
            <p><strong>ИНН:</strong>7707083893</p>
            <p><strong>ФИО:</strong> Сефиханова Алина Кюруглиевна</p>
            

            <h2>Поддержка</h2>
            <p>Если у вас возникли вопросы по работе сервиса или оплате, обращайтесь в службу поддержки.</p>

            <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#fffacd', borderRadius: '8px' }}>
                <p><strong>Важно:</strong> Это учебный проект, используется только в целях практики с ЮKassa.</p>
            </div>
        </div>
    );
};

export default Contacts;