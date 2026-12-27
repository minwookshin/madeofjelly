import * as React from "react";
export declare function Resizable({ initial, left, right, onChange, }: {
    initial?: number;
    left: React.ReactNode;
    right: React.ReactNode;
    onChange?: (v: number) => void;
}): React.JSX.Element;
