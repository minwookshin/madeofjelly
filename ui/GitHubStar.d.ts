import * as React from "react";
type Props = Omit<React.ComponentPropsWithoutRef<"a">, "children" | "href"> & {
    repo: string;
    stars: number | null;
};
export declare function GitHubStar({ repo, stars, ...props }: Props): React.JSX.Element;
export {};
