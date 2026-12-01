import assert from "node:assert/strict";
import test from "node:test";

import { extractCommand } from "./trustabl-bin.js";

test("extractCommand uses Windows' System32 tar for the zip when it exists", () => {
  const sysTar = "C:\\Windows\\System32\\tar.exe";
  assert.deepEqual(extractCommand("C:\\a\\t.zip", "C:\\d", "win32", sysTar), [sysTar, ["-xf", "C:\\a\\t.zip", "-C", "C:\\d"]]);
  assert.deepEqual(extractCommand("/a/it's.tgz", "/b", "linux"), ["tar", ["-xf", "/a/it's.tgz", "-C", "/b"]]);
});

test("extractCommand falls back to Expand-Archive with errors as failures, doubling single quotes", () => {
  const [cmd, args] = extractCommand("C:\\Users\\O'Brien\\a.zip", "C:\\Users\\O'Brien\\.trustabl-cursor\\v1", "win32", null);
  assert.equal(cmd, "powershell");
  assert.equal(
    args.at(-1),
    "$ErrorActionPreference = 'Stop'; Expand-Archive -LiteralPath 'C:\\Users\\O''Brien\\a.zip' -DestinationPath 'C:\\Users\\O''Brien\\.trustabl-cursor\\v1' -Force",
  );
});
