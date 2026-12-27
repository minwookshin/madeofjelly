import * as React from "react";
type Props = {
    onUpload: (file: File) => Promise<void>;
    maxBytes?: number;
};
export declare function FileUpload({ onUpload, maxBytes }: Props): React.JSX.Element;
export {};
