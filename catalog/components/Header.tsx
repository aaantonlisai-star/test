const links = [
  { href: "/", label: "Главная" },
  { href: "/catalog/search?category=car", label: "Авто из США" },
  { href: "/#cases", label: "Кейсы" },
  { href: "/calculator/", label: "Калькулятор" },
  { href: "/#contact", label: "Контакты" },
];

export function Header() {
  return (
    <header className="header">
      <a href="/" className="logo" aria-label="Горизонт Авто — главная">
        <img src="/assets/img/logo-mark.webp" width="40" height="29" alt="" />
        <span>ГОРИЗОНТ <span style={{color:"#b93249"}}>АВТО</span></span>
      </a>
      <nav className="nav" aria-label="Разделы">
        {links.map(link => <a key={link.href} href={link.href} className={link.label === "Авто из США" ? "is-active" : undefined}>{link.label}</a>)}
      </nav>
      <a className="header-phone" href="tel:+375255002922">+375 25 500-29-22</a>
      <details className="header-menu">
        <summary aria-label="Меню"><span aria-hidden="true">☰</span><span>Меню</span></summary>
        <nav aria-label="Мобильное меню">
          {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href="tel:+375255002922">+375 25 500-29-22</a>
        </nav>
      </details>
    </header>
  );
}
