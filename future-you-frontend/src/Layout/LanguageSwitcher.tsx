import type { language } from "../types/language";
import { Globe } from "lucide-react";

type LanguageOption = {
    label: string;
    value: language;
};

type Props = {
    language: language;
    setLanguage: (language: language) => void;
};

export const LanguageSwitcher = ({
    language,
    setLanguage
}: Props) => {
    const languages: LanguageOption[] = [
        { label: "NL", value: "nl" },
        { label: "EN", value: "en" },
        { label: "مصري", value: "arz" },
    ];

    return (
        <div className="player-language">
            <Globe size={18} aria-hidden="true" />

            <div className="player-language-options">
                {languages.map((lang) => (
                    <button
                        key={lang.value}
                        type="button"
                        onClick={() => setLanguage(lang.value)}
                        aria-pressed={language === lang.value}
                        className="player-language-option"
                    >
                        {lang.label}
                    </button>
                ))}
            </div>
        </div>
    );
};