import * as React from "react";
type Props = {
    onConfirm: () => void;
    duration?: number;
    label?: string;
};
export declare function HoldToConfirm({ onConfirm, duration, label, }: Props): React.JSX.Element;
export {};
