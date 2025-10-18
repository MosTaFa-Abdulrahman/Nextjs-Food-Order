import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-red-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <h2 className="text-3xl font-bold mb-4">ELBASHA</h2>
            <p className="text-white/90">
              Delicious food delivered to your door. Order now and enjoy the
              best meals in town.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-white/90 hover:text-white transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menus"
                  className="text-white/90 hover:text-white transition"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="text-white/90 hover:text-white transition"
                >
                  Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/90 hover:text-white transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-white/90">
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                <span>01150336189</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2">📧</span>
                <span>mostafa.abulrahman1880@gmail.com</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2">📍</span>
                <span>Cairo, Egypt</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/90">
          <p>&copy; {new Date().getFullYear()} ELBASHA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
