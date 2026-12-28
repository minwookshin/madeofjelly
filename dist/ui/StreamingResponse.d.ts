import * as React from "react";
type Props = {
    text?: string;
    streaming?: boolean;
    interval?: number;
    onComplete?: () => void;
};
export declare function StreamingResponse({ text, streaming, interval, onComplete, }: Props): React.JSX.Element;
export {};
