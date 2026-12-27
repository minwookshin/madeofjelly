import * as React from "react";
type Props = {
    count: number;
    onClear: () => void;
    onArchive: () => Promise<void>;
};
export declare function BulkActions({ count, onClear, onArchive }: Props): React.JSX.Element | null;
export {};
