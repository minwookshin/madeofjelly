import * as React from "react";
type Props = {
    filename: string;
    load: (progress: (value: number) => void) => Promise<Blob>;
};
export declare function DownloadButton({ filename, load }: Props): React.JSX.Element;
export {};
