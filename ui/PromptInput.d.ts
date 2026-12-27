import * as React from "react";
type Props = {
    onSend: (prompt: string, signal: AbortSignal) => Promise<void>;
    placeholder?: string;
};
export declare function PromptInput({ onSend, placeholder }: Props): React.JSX.Element;
export {};
