import * as React from "react";
type Props = {
    people?: {
        name: string;
        x: number;
        y: number;
    }[];
    onFollow?: (name: string | null) => void;
};
export declare function LiveCollaboration({ people, onFollow, }: Props): React.JSX.Element;
export {};
