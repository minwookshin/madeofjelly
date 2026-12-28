import * as React from "react";
type Props = {
    pages: number;
    page?: number;
    onChange?: (page: number) => void;
};
export declare function Pagination({ pages, page, onChange }: Props): React.JSX.Element;
export {};
