import * as React from "react";
type Props = {
    steps?: string[];
    current?: number;
    interval?: number;
    onStep?: (index: number) => void;
};
export declare function AgentActivity({ steps, current, interval, onStep, }: Props): React.JSX.Element;
export {};
