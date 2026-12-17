type Props = {
    label: string;
    href: string;
    isActive: boolean;
};

export const GameMenuItem = ({
    label,
    href,
    isActive
}: Props) => {
    return (
        <a
            href={href}
            className="game-menu-item"
            aria-current={isActive ? "page" : undefined}
        >
            <span>{label}</span>

            {isActive && (
                <span aria-hidden="true">→</span>
            )}
        </a>
    );
};