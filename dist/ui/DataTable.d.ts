import * as React from "react";
export declare function DataTable({ rows, onSort, }: {
    rows?: [string, number][];
    onSort?: (column: number, ascending: boolean) => void;
}): React.JSX.Element;
