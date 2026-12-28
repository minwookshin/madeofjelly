import * as React from "react";
type Props = {
    amount?: number;
    claimed?: boolean;
    onClaim?: () => Promise<void> | void;
};
export declare function RewardButton({ amount, claimed, onClaim }: Props): React.JSX.Element;
export {};
