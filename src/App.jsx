import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const TEST_ACCOUNTS = [
  { role: 'Admin', login: 'admin', pass: '111', color: 'linear-gradient(135deg, #ff4d4d, #f9ca24)' },
  { role: 'Student', login: 'student', pass: '222', color: 'linear-gradient(135deg, #4da6ff, #341f97)' },
  { role: 'User', login: 'user', pass: '333', color: 'linear-gradient(135deg, #4dff88, #10ac84)' }
];

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('currentUser')) || null);
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem('currentTab') || 'Home');
  const [loginData, setLoginData] = useState({ login: '', pass: '' });
  const scrollRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('currentTab', activeTab);
  }, [user, activeTab]);

  useEffect(() => {
    if (user && scrollRef.current) {
      const savedScroll = localStorage.getItem(`scrollPos_${user.role}_${activeTab}`);
      scrollRef.current.scrollTo({ top: savedScroll ? parseInt(savedScroll, 10) : 0, behavior: 'smooth' });
    }
  }, [activeTab, user]);

  const handleLogin = (e) => {
    e.preventDefault();
    const found = TEST_ACCOUNTS.find(acc => acc.login === loginData.login && acc.pass === loginData.pass);
    if (found) setUser(found); else alert('Неверный логин или пароль!');
  };

  const handleScroll = (e) => {
    if (user) localStorage.setItem(`scrollPos_${user.role}_${activeTab}`, e.target.scrollTop);
  };

  const logout = () => { setUser(null); localStorage.clear(); };

  if (!user) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="brand-logo">🌊</div>
          <h2>Wave Portal</h2>
          <p className="subtitle">Введите свои данные для входа</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <input type="text" placeholder="Логин" onChange={e => setLoginData({...loginData, login: e.target.value})} required />
            </div>
            <div className="input-group">
              <input type="password" placeholder="Пароль" onChange={e => setLoginData({...loginData, pass: e.target.value})} required />
            </div>
            <button type="submit" className="btn-login">Войти в систему</button>
          </form>
          <div className="test-accs">
            <p>Доступные аккаунты:</p>
            {TEST_ACCOUNTS.map(acc => (
              <div key={acc.role} className="acc-hint">
                <span>{acc.role}:</span> <code>{acc.login} / {acc.pass}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-circle" style={{background: user.color}}>W</div>
          <h3>Wave OS</h3>
        </div>
        <nav className="side-nav">
          <button className={activeTab === 'Home' ? 'active' : ''} onClick={() => setActiveTab('Home')}><span>🏠</span> Главная</button>
          <button className={activeTab === 'About' ? 'active' : ''} onClick={() => setActiveTab('About')}><span>ℹ️</span> О системе</button>
          <button className={activeTab === 'Profile' ? 'active' : ''} onClick={() => setActiveTab('Profile')}><span>👤</span> Профиль</button>
        </nav>
        <button onClick={logout} className="logout-btn">Выйти</button>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h2>{activeTab}</h2>
          <div className="user-badge">
            <span className="role-tag" style={{background: user.color}}>{user.role}</span>
            <span className="user-name">{user.login}</span>
          </div>
        </header>

        <div className="scroll-area" ref={scrollRef} onScroll={handleScroll}>
          <div className="content-container">
            {activeTab === 'Home' && (
              <div className="fade-in">
                <h3 className="welcome-text">Лента новостей</h3>
                {[1, 2, 3, 4, 5].map(i => (
                  <div className="news-card" key={i}>
                    <div className="card-banner" style={{background: user.color}}>Новость #{i}</div>
                    <div className="card-body">
                      <h4>Обновление протокола безопасности</h4>
                      <p>Специально для роли <strong>{user.role}</strong> подготовлен новый отчет. Прокрутка страницы сохраняется автоматически.</p>
                      <button className="read-more">Читать далее</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'About' && (
              <div className="fade-in info-page">
                <h3>О платформе</h3>
                <div className="glass-panel">
                  <p><strong>Wave OS</strong> — это демонстрационная панель с сохранением состояния. Вы вошли как <b>{user.role}</b>.</p>
                  <p>Мы используем локальное хранилище для запоминания вашей позиции скролла. Это удобно при работе с большими документами.</p>
                  <div className="dummy-text">
                    {[...Array(10)].map((_, i) => <p key={i}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Плавная прокрутка и мягкие тени создают ощущение глубины.</p>)}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Profile' && (
              <div className="fade-in profile-container">
                <div className="profile-header-card" style={{background: user.color}}>
                  <div className="avatar-large">{user.role[0]}</div>
                  <h3>{user.login}</h3>
                  <p>{user.role} Account</p>
                </div>
                <div className="stats-grid">
                  <div className="stat-card"><h5>Статус</h5><p>В сети</p></div>
                  <div className="stat-card"><h5>Доступ</h5><p>Уровень {user.role === 'Admin' ? '1' : '3'}</p></div>
                  <div className="stat-card"><h5>Сессия</h5><p>Активна</p></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;