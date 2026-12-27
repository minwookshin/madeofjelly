import * as React from "react";
export declare function ReorderList({ initial, onChange, }: {
    initial: {
        id: string;
        label: string;
        icon?: "image" | "file" | "code";
    }[];
    onChange: (ids: string[]) => void;
}): React.JSX.Element;
