import * as React from "react";
export declare function ShareAccess({ url, initial, onSave, }: {
    url: string;
    initial?: "private" | "link";
    onSave: (access: "private" | "link") => Promise<void>;
}): React.JSX.Element;
