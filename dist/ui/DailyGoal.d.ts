import * as React from "react";
type Props = {
    value?: number;
    defaultValue?: number;
    onChange?: (minutes: number) => void;
};
export declare function DailyGoal({ value, defaultValue, onChange }: Props): React.JSX.Element;
export {};
