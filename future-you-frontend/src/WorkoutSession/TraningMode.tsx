import { ChevronRight } from "lucide-react";

type Props = {
    title: string;
    description?: string;
    image?: string;
    isSelected: boolean;
    isWide?: boolean;
    onSelect: () => void;
};

export const TrainingMode = ({
    title,
    description,
    image,
    isSelected,
    isWide = false,
    onSelect
}: Props) => {
    return (
        <button
            type="button"
            className="training-mode"
            aria-pressed={isSelected}
            data-wide={isWide}
            onClick={onSelect}
        >
            {image && (
                <img
                    src={image}
                    alt=""
                    className="training-mode-image"
                />
            )}

            <div className="training-mode-content">
                <h2>{title}</h2>

                {description && <span>{description}</span>}

                <ChevronRight aria-hidden="true" />
            </div>
        </button>
    );
};