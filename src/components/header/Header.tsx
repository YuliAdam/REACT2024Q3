import logo from '../../assets/logo.svg';
import './header.scss';

export default function Header() {
  return (
    <header className="header">
      <div className="header_logo">
        <img src={logo} alt="Open-Meteo logo" />
        <h1>Open-Meteo</h1>
      </div>
    </header>
  );
}
