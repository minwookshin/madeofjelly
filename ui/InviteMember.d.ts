import * as React from "react";
type Props = {
    onInvite: (email: string, role: string) => Promise<void>;
    roles?: string[];
};
export declare function InviteMember({ onInvite, roles }: Props): React.JSX.Element;
export {};
