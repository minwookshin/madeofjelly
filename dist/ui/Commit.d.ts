import * as React from "react";
export declare function Commit({ hash, title, changes, }: {
    hash: string;
    title: string;
    changes: {
        file: string;
        added: number;
        removed: number;
    }[];
}): React.JSX.Element;
