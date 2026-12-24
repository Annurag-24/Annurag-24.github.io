import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

type ForbiddenFixture = { clients: string[]; identifiers: string[] };

const FIXTURE_PATH = join(__dirname, "..", "fixtures", "forbidden-names.local.json");
const ENV_NAME = "FORBIDDEN_NAMES_JSON";

const HELP =
  `Confidentiality tests need the forbidden-name list, which is deliberately not in the repository.\n` +
  `Provide it either as tests/fixtures/forbidden-names.local.json (gitignored; copy forbidden-names.example.json and fill it in)\n` +
  `or as the ${ENV_NAME} environment variable (the same JSON; in CI, store it as an encrypted secret).`;

function readFixture(): ForbiddenFixture {
  const raw = process.env[ENV_NAME] ?? (existsSync(FIXTURE_PATH) ? readFileSync(FIXTURE_PATH, "utf8") : undefined);
  if (!raw) throw new Error(`Forbidden-name fixture is missing.\n${HELP}`);
  const data = JSON.parse(raw) as Partial<ForbiddenFixture>;
  const clients = data.clients ?? [];
  const identifiers = data.identifiers ?? [];
  if (clients.length === 0 || identifiers.length === 0) {
    throw new Error(`Forbidden-name fixture must contain non-empty "clients" and "identifiers" arrays.\n${HELP}`);
  }
  if (clients.some((c) => /^example/i.test(c))) throw new Error(`Forbidden-name fixture still holds the example placeholders.\n${HELP}`);
  return { clients, identifiers };
}

const compile = (list: string[]) => new RegExp(list.join("|"), "i");

/** Throws, failing the importing test file, whenever the fixture is absent or empty. */
export function loadForbidden() {
  const { clients, identifiers } = readFixture();
  return { clients: compile(clients), identifiers: compile(identifiers), any: compile([...clients, ...identifiers]) };
}
