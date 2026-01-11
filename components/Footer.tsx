
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-border mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            </div>
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-8 md:mb-0">
                        <span className="text-2xl font-bold text-primary">SmartMoney<span className="text-accent"> Calc</span></span>
                        <p className="mt-2 text-sm text-secondary-text">
                            Making financial calculations simple and accessible for everyone.
                        </p>
                    </div>
                    <div className="flex space-x-6">
                        <Link href="/blog" className="text-sm text-secondary-text hover:text-primary transition-colors">
                            Blog
                        </Link>
                        <Link href="/about" className="text-sm text-secondary-text hover:text-primary transition-colors">
                            About
                        </Link>
                        <Link href="/contact" className="text-sm text-secondary-text hover:text-primary transition-colors">
                            Contact
                        </Link>
                        <Link href="/privacy-policy" className="text-sm text-secondary-text hover:text-primary transition-colors">
                            Privacy Policy
                        </Link>
                    </div>
                </div>
                <div className="mt-8 border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-secondary-text">
                        &copy; {new Date().getFullYear()} SmartMoney Calc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-secondary-text">
                        <span>Powered by</span>
                        <a
                            href="https://codenaxa.web.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 font-semibold text-primary hover:text-[#8B5CF6] transition-colors"
                        >
                            <span>CodeNaxa</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
