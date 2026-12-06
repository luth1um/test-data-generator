import { readFile } from "node:fs/promises";

import init from "test-data-kit";

const wasm = await readFile(new URL("../../node_modules/test-data-kit/test_data_kit_wasm_bg.wasm", import.meta.url));
await init({ module_or_path: wasm });
