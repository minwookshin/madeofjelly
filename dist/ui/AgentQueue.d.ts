import * as React from "react";
export declare function AgentQueue({ steps, onRun, }: {
    steps: string[];
    onRun: (step: string, index: number) => Promise<void>;
}): React.JSX.Element;
