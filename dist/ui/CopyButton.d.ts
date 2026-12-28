import * as React from "react";
type Props = {
    text: string;
    label?: string;
    onCopied?: () => void;
    className?: string;
};
export declare function CopyButton({ text, label, onCopied, className, }: Props): React.JSX.Element;
export {};
