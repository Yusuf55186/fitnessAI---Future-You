import { ChevronRight } from "lucide-react";

type AccountProps = {
    username: string;
};

export const Account = ({ username }: AccountProps) => {
    return (
        <div className="player-account">
            <div className="player-avatar">
                <span>{username.charAt(0).toUpperCase()}</span>
            </div>

            <span className="app-shell-account-name">
                {username}
            </span>

            <ChevronRight
                className="player-account-chevron"
                size={18}
                aria-hidden="true"
            />
        </div>
    );
};