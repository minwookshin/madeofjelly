import * as React from "react";
type Props = {
    filename: string;
    code: string;
    onRun: (code: string, signal: AbortSignal) => Promise<string>;
};
export declare function Sandbox({ filename, code, onRun }: Props): React.JSX.Element;
export {};
