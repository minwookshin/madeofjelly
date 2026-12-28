import * as React from "react";
export declare function Suggestion({ suggestions, onSend, }: {
    suggestions: string[];
    onSend: (text: string) => Promise<void>;
}): React.JSX.Element;
