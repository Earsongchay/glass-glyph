export declare const commandName = "glassglyph";
type IO = {
    out: (s: string) => void;
    err: (s: string) => void;
};
export declare function runCli(args: string[], io?: IO): Promise<number>;
export {};
