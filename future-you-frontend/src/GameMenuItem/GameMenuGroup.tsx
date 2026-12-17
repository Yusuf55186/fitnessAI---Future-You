import { useId, useState, useEffect } from "react";
import { GameMenuItem } from "./GameMenu";

type MenuItem = {
    label: string;
    href: string;
};

type Props = {
    title: string;
    items: MenuItem[];
    activePath: string;
};

export const GameMenuGroup = ({
    title,
    items,
    activePath
}: Props) => {
    const id = useId();

    const hasActiveItem = items.some(
        item => item.href === activePath
    );

    const [isOpen, setIsOpen] = useState(hasActiveItem);

    useEffect(() => {
        if (hasActiveItem) {
            setIsOpen(true);
        }
    }, [activePath, hasActiveItem]);

    return (
        <div className="game-menu-group">
            <button
                type="button"
                className="game-menu-item"
                data-active={hasActiveItem}
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setIsOpen(prev => !prev)}
            >
                <span>{title}</span>

                <span
    className="game-menu-chevron"
    aria-hidden="true"
>
    ▾
</span>
            </button>
            


            
                
            <ul
                className="game-menu-submenu"
                hidden={isOpen}
            id={id}
            >
                {items.map(item => (
                    <li key={item.href}>
                        <GameMenuItem
                            label={item.label}
                            href={item.href}
                            isActive={activePath === item.href}
                        />
                    </li>
                ))}
            </ul>
            </div>
            
    );
};