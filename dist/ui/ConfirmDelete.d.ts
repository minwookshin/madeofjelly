import * as React from "react";
type Props = {
    item: string;
    onConfirm: () => Promise<void>;
};
export declare function ConfirmDelete({ item, onConfirm }: Props): React.JSX.Element;
export {};
