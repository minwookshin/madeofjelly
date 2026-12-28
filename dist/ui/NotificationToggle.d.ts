import * as React from "react";
type Props = {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (enabled: boolean) => void;
    label?: string;
};
export declare function NotificationToggle({ checked, defaultChecked, onChange, label, }: Props): React.JSX.Element;
export {};
