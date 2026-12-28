import * as React from "react";
type Props = {
    actions: string[];
    onSelect: (action: string) => void;
};
export declare function CommandMenu({ actions, onSelect }: Props): React.JSX.Element;
export {};
