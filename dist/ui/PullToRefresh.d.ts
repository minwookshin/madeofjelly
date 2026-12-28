import * as React from "react";
type Props = {
    onRefresh: () => void | Promise<void>;
};
export declare function PullToRefresh({ onRefresh }: Props): React.JSX.Element;
export {};
