const getContentfulEnvironment = require("../getContentfulEnvironment");

const TARGET_CONTENT_TYPES = ["events", "news", "galleryAlbum"];
const SLUG_FIELD_ID = "slug";
const SLUG_REGEX_PATTERN = "^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$";
const LEGACY_SLUG_REGEX_PATTERN = "^[a-z0-9]+(?:-[a-z0-9]+)*$";
const SLUG_GUARD_MESSAGE =
	"Slug can only contain letters (A-Z, a-z), numbers and hyphens (example: My-Event-2026).";

const isSlugGuardValidation = (validation) => {
	if (!validation || typeof validation !== "object") {
		return false;
	}

	if (typeof validation.message === "string") {
		return validation.message.includes("Slug can only contain");
	}

	if (!validation.regexp || typeof validation.regexp.pattern !== "string") {
		return false;
	}

	return (
		validation.regexp.pattern === SLUG_REGEX_PATTERN ||
		validation.regexp.pattern === LEGACY_SLUG_REGEX_PATTERN
	);
};

const hasSlugGuardValidation = (validations) => {
	if (!Array.isArray(validations)) {
		return false;
	}

	return validations.some(
		(validation) =>
			isSlugGuardValidation(validation) &&
			validation.regexp?.pattern === SLUG_REGEX_PATTERN,
	);
};

const createSlugGuardValidation = () => ({
	regexp: {
		pattern: SLUG_REGEX_PATTERN,
	},
	message: SLUG_GUARD_MESSAGE,
});

const upsertSlugGuard = (field) => {
	const sourceValidations = Array.isArray(field.validations)
		? [...field.validations]
		: [];
	const currentValidations = sourceValidations.filter(
		(validation) => !isSlugGuardValidation(validation),
	);

	if (hasSlugGuardValidation(sourceValidations)) {
		return {
			changed: false,
			validations: sourceValidations,
		};
	}

	const nextValidations = [...currentValidations, createSlugGuardValidation()];

	return {
		changed: true,
		validations: nextValidations,
	};
};

const applySlugGuardToContentType = async ({
	environment,
	contentTypeId,
	applyChanges,
}) => {
	const contentType = await environment.getContentType(contentTypeId);
	const slugField = contentType.fields.find(
		(field) => field.id === SLUG_FIELD_ID,
	);

	if (!slugField) {
		console.warn(
			`[warn] Content type '${contentTypeId}' has no '${SLUG_FIELD_ID}' field. Skipping.`,
		);
		return;
	}

	const { changed, validations } = upsertSlugGuard(slugField);

	if (!changed) {
		console.log(
			`[ok] Content type '${contentTypeId}' already has slug guard validation.`,
		);
		return;
	}

	if (!applyChanges) {
		console.log(
			`[dry-run] Would add slug guard validation to '${contentTypeId}.${SLUG_FIELD_ID}'.`,
		);
		return;
	}

	slugField.validations = validations;
	const updatedContentType = await contentType.update();
	await updatedContentType.publish();

	console.log(
		`[updated] Added slug guard validation and published content type '${contentTypeId}'.`,
	);
};

const run = async () => {
	const applyChanges = process.argv.includes("--apply");

	if (!applyChanges) {
		console.log(
			"[dry-run] No Contentful models will be changed. Run with '--apply' to update and publish content types.",
		);
	}

	const environment = await getContentfulEnvironment();

	await TARGET_CONTENT_TYPES.reduce(async (previousPromise, contentTypeId) => {
		await previousPromise;
		return applySlugGuardToContentType({
			environment,
			contentTypeId,
			applyChanges,
		});
	}, Promise.resolve());
};

const main = async () => {
	try {
		await run();
	} catch (error) {
		console.error("[error] Failed to enforce Contentful slug guard.");
		console.error(error);
		process.exit(1);
	}
};

main();
