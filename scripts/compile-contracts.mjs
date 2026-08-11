import fs from "node:fs";
import path from "node:path";
import solc from "solc";

const root = process.cwd();
const contractDir = path.join(root, "contracts");
const outputDir = path.join(root, "artifacts", "contracts");
const contractFiles = ["StakefoldTestToken.sol", "StakefoldVault.sol"];

const sources = Object.fromEntries(
  contractFiles.map((file) => [
    file,
    { content: fs.readFileSync(path.join(contractDir, file), "utf8") },
  ]),
);

function findImports(importPath) {
  const candidates = [
    path.join(root, "node_modules", importPath),
    path.join(contractDir, importPath),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return { contents: fs.readFileSync(candidate, "utf8") };
    }
  }

  return { error: `Import not found: ${importPath}` };
}

const input = {
  language: "Solidity",
  sources,
  settings: {
    optimizer: { enabled: true, runs: 200 },
    evmVersion: "paris",
    outputSelection: {
      "*": {
        "*": ["abi", "evm.bytecode.object", "evm.deployedBytecode.object", "metadata"],
      },
    },
  },
};

const output = JSON.parse(solc.compile(JSON.stringify(input), { import: findImports }));
const errors = output.errors ?? [];

for (const error of errors) {
  const line = `${error.severity.toUpperCase()}: ${error.formattedMessage}`;
  if (error.severity === "error") console.error(line);
  else console.warn(line);
}

if (errors.some((error) => error.severity === "error")) {
  process.exit(1);
}

fs.rmSync(outputDir, { recursive: true, force: true });

for (const file of contractFiles) {
  const contracts = output.contracts[file];
  for (const [name, artifact] of Object.entries(contracts)) {
    const targetDir = path.join(outputDir, file);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(
      path.join(targetDir, `${name}.json`),
      JSON.stringify(
        {
          contractName: name,
          sourceName: file,
          abi: artifact.abi,
          bytecode: `0x${artifact.evm.bytecode.object}`,
          deployedBytecode: `0x${artifact.evm.deployedBytecode.object}`,
          compiler: solc.version(),
        },
        null,
        2,
      ),
    );
    console.log(`Compiled ${name}`);
  }
}

console.log(`Artifacts written to ${path.relative(root, outputDir)}`);
