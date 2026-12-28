import * as React from "react";
type Props = {
    service?: string;
    connected?: boolean;
    onConnect: (next: boolean) => Promise<void>;
};
export declare function IntegrationCard({ service, connected, onConnect, }: Props): React.JSX.Element;
export {};
