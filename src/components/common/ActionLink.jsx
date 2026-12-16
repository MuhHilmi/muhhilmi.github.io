function ActionLink({
    href,
    icon: Icon,
    children,
    variant = "outline",
    download = false,
    external = false,
}) {
    const variants = {
        primary: "bg-light text-floor hover:bg-white",
        outline: "border border-wall/50 text-white hover:border-light",
        dark: "bg-floor text-white hover:bg-moss",
        darkOutline: "border-2 border-floor text-floor hover:bg-floor hover:text-white",
    };

    return (
        <a
            href={href}
            download={download || undefined}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`inline-flex max-w-full items-center gap-2 break-all rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${variants[variant]}`}
        >
            {Icon && <Icon size={16} className="shrink-0" />}
            {children}
        </a>
    );
}

export default ActionLink;
