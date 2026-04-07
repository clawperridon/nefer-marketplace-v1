import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl tracking-wider mb-4">NEFER</h3>
            <p className="text-gray-400 text-sm">
              Discover and support emerging fashion brands from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/marketplace" className="text-gray-400 hover:text-accent transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/brands" className="text-gray-400 hover:text-accent transition-colors">
                  Brands
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-gray-400 hover:text-accent transition-colors">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* For Brands */}
          <div>
            <h4 className="font-semibold mb-4">For Brands</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/register" className="text-gray-400 hover:text-accent transition-colors">
                  Join as a Brand
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-gray-400 hover:text-accent transition-colors">
                  Brand Dashboard
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-accent transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-accent transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} NEFER. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
