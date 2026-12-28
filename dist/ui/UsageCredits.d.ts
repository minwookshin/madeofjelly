import * as React from "react";
type Props = {
    limit?: number;
    initial?: number;
    cost?: number;
    remaining?: number;
    onSpend?: (amount: number) => void;
};
export declare function UsageCredits({ limit, initial, cost, remaining, onSpend, }: Props): React.JSX.Element;
export {};
