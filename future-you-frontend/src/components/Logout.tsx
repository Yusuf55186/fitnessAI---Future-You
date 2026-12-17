import { LogOut } from "lucide-react";
import { Button } from "./ui/Button/Button";

type Props = {
    onLogout: () => Promise<void>;
};

export const LogoutUser = ({ onLogout }: Props) => {
    return (
        <div className="player-logout">
            <Button onClick={onLogout} variant="secondary">
                <LogOut size={18} aria-hidden="true" />
                <span>Log out</span>
            </Button>
        </div>
    );
};