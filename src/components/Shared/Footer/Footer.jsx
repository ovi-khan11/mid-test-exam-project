// src/components/Shared/Footer/Footer.jsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="
      footer
      bg-gray-400
      text-base-content
      border-t border-base-300
      p-6 sm:p-8 md:p-12
      grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8
      "
    >
      {/* Column 1: Logo + বর্ণনা */}
      <div className="flex flex-col">
        <a href="/" className="flex items-center space-x-2 mb-4 hover:opacity-80 transition">
          <img src="/logo.svg" alt="logo" className="h-9 w-auto" />
          <span className="text-xl font-bold text-primary">BondhuTech</span>
        </a>
        <p className="text-sm leading-relaxed opacity-80">
          Innovative web apps built with modern tools & minimal code.
        </p>
      </div>

      {/* Column 2: Quick Links */}
      <nav>
        <h6 className="footer-title">Quick Links</h6>
        <ul className="text-sm space-y-2">
          <li><a href="/" className="link link-hover">Home</a></li>
          <li><a href="/about" className="link link-hover">About</a></li>
          <li><a href="/services" className="link link-hover">Services</a></li>
          <li><a href="/blog" className="link link-hover">Blog</a></li>
          <li><a href="/contact" className="link link-hover">Contact</a></li>
        </ul>
      </nav>

      {/* Column 3: Legal Links */}
      <nav>
        <h6 className="footer-title">Legal</h6>
        <ul className="text-sm space-y-2">
          <li><a href="/privacy" className="link link-hover">Privacy Policy</a></li>
          <li><a href="/terms" className="link link-hover">Terms of Use</a></li>
          <li><a href="/cookies" className="link link-hover">Cookie Notice</a></li>
        </ul>
      </nav>

      {/* Column 4: Social Icons + Copyright */}
      <div className="flex flex-col items-start lg:items-end space-y-4">
        <div className="flex space-x-3">
          {/* Twitter */}
          <a href="#" aria-label="Twitter" className="transition hover:text-primary text-base-content/80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
              className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path
                d="M22.46 6c-.77.35-1.6.58-2.46.69a4.26 4.26 0 001.88-2.35 8.47 8.47 0 01-2.70 1.01 4.24 4.24 0 00-7.23 3.87A12.02 12.02 0 013 4.84a4.24 4.24 0 001.31 5.66 4.21 4.21 0 01-1.92-.53v.05a4.24 4.24 0 003.40 4.16 4.24 4.24 0 01-1.91.07 4.24 4.24 0 003.96 2.95A8.51 8.51 0 012 19.54a12.03 12.03 0 006.53 1.91c7.85 0 12.14-6.50 12.14-12.14 0-.18 0-.37-.01-.55A8.69 8.69 0 0024 5.38 8.36 8.36 0 0122.46 6z"
              />
            </svg>
          </a>

          {/* GitHub */}
          <a href="#" aria-label="GitHub" className="transition hover:text-primary text-base-content/80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
              className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              <path
                d="M12 .5a11.5 11.5 0 00-3.64 22.46c.58.11.79-.25.79-.56v-1.96c-3.22.70-3.90-1.55-3.90-1.55a3.04 3.04 0 00-1.28-1.68c-1.05-.72.08-.71.08-.71a2.41 2.41 0 011.76 1.18 2.44 2.44 0 003.35.96 2.44 2.44 0 01.73-1.53c-2.57-.29-5.28-1.29-5.28-5.72 0-1.26.45-2.29 1.18-3.10a4.15 4.15 0 01.11-3.05s.96-.31 3.13 1.18a10.84 10.84 0 015.71 0c2.17-1.49 3.13-1.18 3.13-1.18a4.15 4.15 0 01.11 3.05 3.10 3.10 0 011.18 3.10c0 4.43-2.71 5.42-5.29 5.72a2.57 2.57 0 01.73 1.60v2.38c0 .31.21.68.80.56A11.50 11.50 0 0112 .5z"
              />
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="#" aria-label="LinkedIn" className="transition hover:text-primary text-base-content/80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor"
              className="h-6 w-6 fill-current" viewBox="0 0 448 512">
              <path
                d="M100.28 448H7.4V148.9h92.88zm-46.44-352a53.72 53.72 0
               11.13 53.7A53.71 53.71 0 1153.84 96zM447.9 448h-92.7V302.4c0-34.7-12.44
               -58.4-43.55-58.4-23.77 0-37.94 16-44.24 31.4-2.26 5.5-2.83
               13.2-2.83 20.9V448h-92.76s1.24-265.1
               0-292.6h92.76v41.5c12.32-19
               34.33-46.2 83.43-46.2 60.9 0
               106.7 39.8
               106.7 125.3z"
              />
            </svg>
          </a>
        </div>

        <div className="text-xs opacity-60">
          © {new Date().getFullYear()} BondhuTech Ltd.
          <br />
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
