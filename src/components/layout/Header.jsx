import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_TABS } from "../../data/navigation";
import { PROFILE } from "../../data/portfolio";

function Header({ activeSection, onNavigate }) {
    const [menuOpen, setMenuOpen] = useState(false);

    function handleNavigate(id) {
        onNavigate(id);
        setMenuOpen(false);
    }

    function renderTabs(className) {
        return NAV_TABS.map((tab) => {
            const isActive = activeSection === tab.id;

            return (
                <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavigate(tab.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`${className} cursor-pointer border-b-2 text-sm font-medium transition-colors ${isActive ? "border-wall text-white" : "border-transparent text-mist hover:text-white"}`}
                >
                    {tab.label}
                </button>
            );
        });
    }

    return (
        <header className="sticky top-0 z-20 border-b border-line bg-floor/95 backdrop-blur">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex h-16 items-center justify-between">
                    <a href="#top" className="font-display text-lg font-bold">
                        {PROFILE.name}
                    </a>

                    <nav aria-label="Navigasi utama" className="hidden gap-7 md:flex">
                        {renderTabs("py-1")}
                    </nav>

                    <button
                        type="button"
                        className="-mr-2 p-2 md:hidden"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {menuOpen && (
                    <nav id="mobile-navigation" aria-label="Navigasi mobile" className="flex flex-col items-start pb-4 md:hidden">
                        {renderTabs("py-2")}
                    </nav>
                )}
            </div>
        </header>
    );
}

export default Header;
