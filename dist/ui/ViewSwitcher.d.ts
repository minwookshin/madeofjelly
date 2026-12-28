import * as React from "react";
type Props = {
    value?: "Table" | "Board" | "Columns";
    onChange?: (view: "Table" | "Board" | "Columns") => void;
};
export declare function ViewSwitcher({ value, onChange }: Props): React.JSX.Element;
export {};
