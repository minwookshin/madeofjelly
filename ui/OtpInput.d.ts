import * as React from "react";
export declare function OtpInput({ onVerify, }: {
    onVerify: (code: string) => Promise<boolean>;
}): React.JSX.Element;
