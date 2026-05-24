import { NavLink, Outlet, useLocation } from 'react-router-dom'

function Layout() {
  const location = useLocation()

  return (
    <div className="app">
      <header className="header">
        <h2>Информационный сайт</h2>

        <nav className="menu">
          <NavLink to="/" end>
            Главная
          </NavLink>
          <NavLink to="/about">О нас</NavLink>
          <NavLink to="/services">Услуги</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>

        <p>Текущая страница: {location.pathname}</p>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">© 2025</footer>
    </div>
  )
}

export default Layout
