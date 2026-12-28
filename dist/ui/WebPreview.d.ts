import * as React from "react";
type Props = {
    title: string;
    code: string;
    children: React.ReactNode;
    onRefresh?: () => void;
};
export declare function WebPreview({ title, code, children, onRefresh }: Props): React.JSX.Element;
export {};
