function App() {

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
  }

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Это учебный проект, используется только в целях попрактиковаться с Юкасса</h1>
      <h2>This is a training project, used solely for practicing with YooKassa</h2>
      <button onClick={onClick} style={{ padding: '10px 20px', fontSize: '16px' }}>Оплатить / Pay</button>
    </div>
  )
}

export default App
