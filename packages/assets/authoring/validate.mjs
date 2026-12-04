import { run } from "./pipeline.mjs";
console.log(`Validated ${await run("validate")} assets`);
