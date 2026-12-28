import * as React from "react";
export declare function SpeechInput({ listen, onText, }: {
    listen: (signal: AbortSignal) => Promise<string>;
    onText: (text: string) => void;
}): React.JSX.Element;
