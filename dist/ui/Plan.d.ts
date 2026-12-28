import * as React from "react";
type Props = {
    title: string;
    steps: string[];
    onStep: (step: string, index: number) => Promise<void>;
    onComplete?: () => void;
};
export declare function Plan({ title, steps, onStep, onComplete }: Props): React.JSX.Element;
export {};
