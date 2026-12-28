import * as React from "react";
export declare function FileTree({ folder, files, onSelect, }: {
    folder: string;
    files: string[];
    onSelect?: (file: string) => void;
}): React.JSX.Element;
