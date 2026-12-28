import * as React from "react";
export declare function JellySlider({ initial, frame, onGrab, label, onChange, }: {
    initial?: number;
    frame?: number;
    onGrab?: () => void;
    label?: string;
    onChange?: (v: number) => void;
}): React.JSX.Element;
