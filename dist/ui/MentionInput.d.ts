import * as React from "react";
export declare function MentionInput({ people, onChange, }: {
    people: {
        id: string;
        name: string;
    }[];
    onChange: (ids: string[]) => void;
}): React.JSX.Element;
