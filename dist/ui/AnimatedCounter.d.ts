import * as React from "react";
type Props = {
    defaultValue?: number;
    value?: number;
    onChange?: (value: number) => void;
};
export declare function AnimatedCounter({ defaultValue, value, onChange }: Props): React.JSX.Element;
export {};
