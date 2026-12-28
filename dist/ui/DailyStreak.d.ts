import * as React from "react";
type Props = {
    days?: number;
    checkedIn?: boolean;
    onCheckIn?: (days: number) => void;
};
export declare function DailyStreak({ days, checkedIn, onCheckIn }: Props): React.JSX.Element;
export {};
