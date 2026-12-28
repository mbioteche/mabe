const { spawnSync } = require("node:child_process");

// The generator and dotenv are development-only dependencies.
// eslint-disable-next-line import/no-extraneous-dependencies
require("dotenv").config();

const spaceId = process.env.NEXT_CONTENTFUL_SPACE_ID;
const environment = process.env.NEXT_CONTENTFUL_ENVIRONMENT;
const token = process.env.CONTENTFUL_MANAGEMENT_API_ACCESS_TOKEN;

if (!spaceId || !environment || !token) {
	process.stderr.write(
		"Missing NEXT_CONTENTFUL_SPACE_ID, NEXT_CONTENTFUL_ENVIRONMENT or CONTENTFUL_MANAGEMENT_API_ACCESS_TOKEN.\n",
	);
	process.exit(1);
}

const result = spawnSync(
	process.execPath,
	[
		require.resolve("cf-content-types-generator/bin/run"),
		"--spaceId",
		spaceId,
		"--environment",
		environment,
		"--out",
		"src/@types/generated",
		"--v10",
		"--jsdoc",
		"--typeguard",
		"--preserve",
	],
	{
		stdio: "inherit",
		env: { ...process.env, CTF_CMA_TOKEN: token },
	},
);

if (result.error) {
	process.stderr.write(`${result.error.message}\n`);
}

process.exit(result.status ?? 1);
