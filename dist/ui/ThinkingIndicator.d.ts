import * as React from "react";
type Props = {
    active?: boolean;
    label?: string;
    completeLabel?: string;
    onChange?: (active: boolean) => void;
};
export declare function ThinkingIndicator({ active, label, completeLabel, onChange, }: Props): React.JSX.Element;
export {};
