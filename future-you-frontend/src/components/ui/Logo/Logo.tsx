import type { ComponentProps } from "react";

type LogoProps = ComponentProps<"span">;

export const Logo = ({
    children,
    className,
    ...props
}: LogoProps) => (
    <span
        {...props}
        className={`fy-logo ${className ?? ""}`}
    >
        <span className="fy-logo-wordmark">
            <span className="fy-logo-future">
                FUTURE
            </span>

            <span className="fy-logo-you">
                YOU
            </span>
        </span>

        {children}
    </span>
);