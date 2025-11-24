import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-2">WanderWorld</h3>
          <p className="text-gray-400">
            Explore the world with us. Find top destinations, travel tips, and guides.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-2">Quick Links</h3>
          <ul>
            <li>
              <Link href="/">
                <span className="hover:text-blue-400 transition-colors cursor-pointer">
                  Home
                </span>
              </Link>
            </li>
            <li>
              <Link href="/blogs">
                <span className="hover:text-blue-400 transition-colors cursor-pointer">
                  Destinations
                </span>
              </Link>
            </li>
            <li>
              <Link href="#about">
                <span className="hover:text-blue-400 transition-colors cursor-pointer">
                  About
                </span>
              </Link>
            </li>
            <li>
              <Link href="#contact">
                <span className="hover:text-blue-400 transition-colors cursor-pointer">
                  Contact
                </span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-bold mb-2">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500 transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-pink-500 transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 text-gray-500 text-center py-4 text-sm">
        &copy; {new Date().getFullYear()} WanderWorld. All rights reserved.
      </div>
    </footer>
  );
}
