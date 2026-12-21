export function Header() {
 return <header className="header"><a href="/" className="logo"><img src="/assets/img/logo-mark.webp" width="40" height="29" alt="" /><span>ГОРИЗОНТ <span style={{color:"#b93249"}}>АВТО</span></span></a><nav className="nav" aria-label="Разделы"><a href="/">Главная</a><a href="/catalog/search?category=car" className="is-active">Авто из США</a><a href="/#cases">Кейсы</a><a href="/calculator/">Калькулятор</a><a href="/#contact">Контакты</a></nav><a className="header-phone" href="tel:+375255002922">+375 25 500-29-22</a></header>;
}
