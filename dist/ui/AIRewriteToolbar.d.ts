import * as React from "react";
export declare function AIRewriteToolbar({ initial, rewrite, }: {
    initial?: string;
    rewrite?: (text: string, mode: string) => Promise<string>;
}): React.JSX.Element;
