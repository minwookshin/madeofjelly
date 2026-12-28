import * as React from "react";
type Props = {
    initial?: number;
    min?: number;
    max?: number;
    onChange?: (count: number) => void;
};
export declare function SeatStepper({ initial, min, max, onChange, }: Props): React.JSX.Element;
export {};
