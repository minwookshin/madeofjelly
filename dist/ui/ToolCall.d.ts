import * as React from "react";
export declare function ToolCall({ name, run, }: {
    name: string;
    run: () => Promise<string>;
}): React.JSX.Element;
