import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);
const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const entry = "SockCoin ($SOCK): 3.1 billion socks lost since 2019 back it 1:1, the dryer ate the audit, and holders vote on which load to search next.";
const path = outDir + "/entry.txt";
writeFileSync(path, entry, "utf8");
chmodSync(path, 0o644);
