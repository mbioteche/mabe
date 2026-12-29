import type { Entry } from "contentful";

import type { TypeFaqFurtherQuestionsSkeleton } from "../../@types/generated";
import { FaqFurtherQuestionsLink } from "./FaqFurtherQuestionsLink";

export function FaqFurtherQuestionsLayout({
	furtherQuestions,
}: {
	furtherQuestions:
		| Entry<
				TypeFaqFurtherQuestionsSkeleton,
				"WITHOUT_UNRESOLVABLE_LINKS",
				string
		  >
		| undefined;
}) {
	if (!furtherQuestions) {
		return null;
	}

	const { title, description, links } = furtherQuestions.fields;

	return (
		<div>
			{title} <br />
			{description}
			{links
				?.filter(Boolean)
				.map((link, index) => (
					<FaqFurtherQuestionsLink key={index} linkData={link} />
				))}
		</div>
	);
}
