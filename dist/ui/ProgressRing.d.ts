import * as React from "react";
type Props = {
    value?: number;
    defaultValue?: number;
    step?: number;
    onChange?: (value: number) => void;
};
export declare function ProgressRing({ value, defaultValue, step, onChange, }: Props): React.JSX.Element;
export {};
