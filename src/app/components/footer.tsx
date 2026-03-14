import { Link } from 'react-router';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <span className="text-white">🕉️</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg">FUN on Wheels</span>
                <span className="text-sm text-gray-300">Travel Agency</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Your trusted partner for comfortable and spiritual journeys from Shirdi to nearby pilgrimage destinations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Packages
                </Link>
              </li>
              <li>
                <Link to="/vehicles" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Vehicles
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-primary transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Taxi Services</li>
              <li>Pilgrimage Tours</li>
              <li>Vehicle Rentals</li>
              <li>Airport Transfers</li>
              <li>Local Sightseeing</li>
              <li>Customized Packages</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <a href="tel:+919175931544" className="flex items-center space-x-2 text-gray-300 hover:text-primary transition-colors text-sm">
                <Phone className="w-4 h-4" />
                <span>+91 98509 59601</span>
              </a>
              <a href="mailto:info@saiganeshtours.com" className="flex items-center space-x-2 text-gray-300 hover:text-primary transition-colors text-sm">
                <Mail className="w-4 h-4" />
                <span>info@saiganeshtours.com</span>
              </a>
              <div className="flex items-start space-x-2 text-gray-300 text-sm">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Near Sai Baba Temple, Shirdi, Maharashtra 423109</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; 2026 FUN on Wheels Tours & Travels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
