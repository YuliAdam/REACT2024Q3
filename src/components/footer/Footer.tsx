import './footer.scss';
import gitHub from '../../assets/gitHub.svg';
import rsSchool from '../../assets/rsSchool.svg';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer_links">
        <div className="footer_links_item">
          <img src={gitHub} alt="Open-Meteo logo" />
          <a
            href="https://github.com/YuliAdam/REACT2024Q3"
            target="_blank"
            rel="noopener noreferrer"
          >
            @YuliAdam
          </a>
        </div>
        <p>/2026/</p>
        <div className="footer_links_item">
          <img src={rsSchool} alt="RS School logo" />
          <a href="https://rs.school/" target="_blank" rel="noopener noreferrer">
            RS School
          </a>
        </div>
      </div>
    </footer>
  );
}
