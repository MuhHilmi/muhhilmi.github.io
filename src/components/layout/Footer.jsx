import { PROFILE } from "../../data/portfolio";

function Footer() {
    return (
        <footer className="mx-auto max-w-6xl px-5 py-8 text-sm text-mist sm:px-8">
            © {new Date().getFullYear()} {PROFILE.name}. Dibuat dengan React.
        </footer>
    );
}

export default Footer;
