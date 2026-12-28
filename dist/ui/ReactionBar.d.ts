import * as React from "react";
type Props = {
    initial?: string[];
    onChange?: (keys: string[]) => void;
};
export declare function ReactionBar({ onChange, initial }: Props): React.JSX.Element;
export {};
