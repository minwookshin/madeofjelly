import * as React from "react";
export declare function ModelSelector({ models, initial, onSelect, }: {
    models: string[];
    initial?: string;
    onSelect?: (name: string) => void;
}): React.JSX.Element;
