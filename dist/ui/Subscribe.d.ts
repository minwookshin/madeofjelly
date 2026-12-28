import * as React from "react";
type Props = {
    onSubscribe: (email: string) => Promise<void>;
    successLabel?: string;
    className?: string;
};
export declare function Subscribe({ onSubscribe, successLabel, className, }: Props): React.JSX.Element;
export {};
