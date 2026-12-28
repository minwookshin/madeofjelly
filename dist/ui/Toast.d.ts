import * as React from "react";
type Props = {
    open: boolean;
    message: string;
    onClose: () => void;
    onUndo?: () => void;
    duration?: number;
};
export declare function Toast({ open, message, onClose, onUndo, duration, }: Props): React.JSX.Element | null;
export {};
