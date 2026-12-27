import * as React from "react";
export declare function ToolApproval({ action, onDecision, }: {
    action: string;
    onDecision: (allow: boolean) => Promise<void>;
}): React.JSX.Element;
