import * as React from "react";
type Props = {
    initial: string;
    onSave: (name: string) => void | Promise<void>;
};
export declare function InlineEdit({ initial, onSave }: Props): React.JSX.Element;
export {};
