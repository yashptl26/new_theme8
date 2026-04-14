import { Mail, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container flex items-center justify-between">
        {/* Left Side: Contact Info */}
        <div className="flex gap-6">
          <a href="mailto:info@cutegiz.com" className="top-bar-item">
            <Mail size={14} />
            <span>info@cutegiz.com</span>
          </a>
          <a href="tel:+1234567890" className="top-bar-item">
            <Phone size={14} />
            <span>+1 (234) 567-890</span>
          </a>
        </div>
        
        {/* Center/Right Text */}
        <div className="top-bar-text hidden-mobile">
          <span>COD to 100/- Advance for confirmation.</span>
        </div>

        {/* Right Side: Social Icons */}
        <div className="flex gap-4">
          <a href="#" className="top-bar-item">
            <FaFacebookF size={14} />
          </a>
          <a href="#" className="top-bar-item">
            <FaInstagram size={14} />
          </a>
          <a href="#" className="top-bar-item">
            <FaTwitter size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
