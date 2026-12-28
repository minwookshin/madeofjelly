import * as React from "react";
type Props = {
    options: string[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
};
export declare function SegmentedControl({ options, value, defaultValue, onChange, }: Props): React.JSX.Element;
export {};
