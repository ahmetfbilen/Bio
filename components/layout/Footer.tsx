export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 text-sm">
                    © {new Date().getFullYear()} Ahmet Faruk Bilen. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    <a href="https://github.com/ahmetfbilen" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors text-sm">
                        GitHub
                    </a>
                    <a href="https://www.linkedin.com/in/ahmet-faruk-bilen-a1a3062b1/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors text-sm">
                        LinkedIn
                    </a>
                    <span className="text-gray-500 text-sm">Built with Next.js & Tailwind</span>
                </div>
            </div>
        </footer>
    );
}
