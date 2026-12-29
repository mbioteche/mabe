import type { Entry } from "contentful";

import type { TypeFaqQuestionGroupSkeleton } from "../../@types/generated";
import { FaqQuestion } from "./FaqQuestion";

export function FaqQuestionGroup({
	questionGroups,
}: {
	questionGroups: (
		| Entry<TypeFaqQuestionGroupSkeleton, "WITHOUT_UNRESOLVABLE_LINKS", string>
		| undefined
	)[];
}) {
	if (questionGroups.length === 0) {
		return null;
	}

	return (
		<div>
			Question groups
			{questionGroups.map((option, index) => (
				<div key={index}>
					<p>{option?.fields?.title}</p>

					{option?.fields.questions
						?.filter(Boolean)
						.map((question, questionIndex) => (
							<FaqQuestion key={questionIndex} questionData={question} />
						))}
				</div>
			))}
		</div>
	);
}
