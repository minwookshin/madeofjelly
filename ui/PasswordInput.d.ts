import * as React from "react";
type Props = {
    name?: string;
    autoComplete?: "current-password" | "new-password" | "off";
    defaultValue?: string;
    onChange?: (v: string) => void;
};
export declare function PasswordInput({ name, autoComplete, defaultValue, onChange, }: Props): React.JSX.Element;
export {};
