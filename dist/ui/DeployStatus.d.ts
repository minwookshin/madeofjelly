import * as React from "react";
type Props = {
    onDeploy: (report: (message: string) => void) => Promise<void>;
};
export declare function DeployStatus({ onDeploy }: Props): React.JSX.Element;
export {};
