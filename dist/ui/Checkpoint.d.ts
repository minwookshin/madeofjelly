import * as React from "react";
export declare function Checkpoint({ label, onRestore, }: {
    label: string;
    onRestore: () => Promise<void>;
}): React.JSX.Element;
