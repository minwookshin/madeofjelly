import * as React from "react";
type Props = {
    options: string[];
    onChange?: (selected: string[]) => void;
};
export declare function FilterChips({ options, onChange }: Props): React.JSX.Element;
export {};
