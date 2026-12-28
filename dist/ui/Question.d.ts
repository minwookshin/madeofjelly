import * as React from "react";
export declare function Question({ title, choices, onAnswer, }: {
    title: string;
    choices: string[];
    onAnswer: (answer: string) => void;
}): React.JSX.Element;
