import * as React from "react";
type Props = {
    agents?: [string, string];
    onTransfer?: (next: string) => void | Promise<void>;
};
export declare function AgentHandoff({ agents, onTransfer, }: Props): React.JSX.Element;
export {};
