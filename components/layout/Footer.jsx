import { Gift } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="wordmark">
          <span className="brand-icon">
            <Gift size={20} />
          </span>
          <span>
            Regalo<span className="brand-blue">Ya</span>
          </span>
        </div>
        <p>Regalos para cada ocasión.</p>
        <small>© {new Date().getFullYear()} RegaloYa</small>
      </div>
    </footer>
  );
}
