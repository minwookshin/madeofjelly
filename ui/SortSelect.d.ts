import * as React from "react";
type Props = {
    options: string[];
    value?: string;
    onChange?: (value: string) => void;
    label?: string;
};
export declare function SortSelect({ options, value, onChange, label, }: Props): React.JSX.Element;
export {};
