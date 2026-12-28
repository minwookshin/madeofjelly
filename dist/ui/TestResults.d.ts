import * as React from "react";
type Props = {
    title: string;
    allowReset?: boolean;
    tests: {
        name: string;
        passed: boolean;
        detail?: string;
    }[];
    onRetry?: (test: {
        name: string;
        passed: boolean;
        detail?: string;
    }, index: number) => Promise<{
        passed: boolean;
        detail?: string;
    }>;
};
export declare function TestResults({ title, tests, onRetry, allowReset, }: Props): React.JSX.Element;
export {};
