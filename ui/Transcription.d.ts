import * as React from "react";
export declare function Transcription({ words, time, playing, onSeek, onToggle, }: {
    words: {
        text: string;
        start: number;
    }[];
    time: number;
    playing: boolean;
    onSeek: (seconds: number) => void;
    onToggle: () => void;
}): React.JSX.Element;
