import * as React from "react";
type Props = {
    file?: string;
    attached?: boolean;
    onChange?: (attached: boolean) => void;
};
export declare function ContextAttachment({ file, attached, onChange, }: Props): React.JSX.Element;
export {};
