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
		<>
			{questionGroups.map((option, index) => (
				<div key={index}>
					<div className="mb-4">
						<h3 className="mabe-h4sb mb-1">{option?.fields?.title}</h3>
						<div className="h-0.5 w-[60px] rounded-sm bg-[#00AB96]" />
					</div>

					<div className="flex flex-col gap-2">
						{option?.fields.questions
							?.filter(Boolean)
							.map((question, questionIndex) => (
								<FaqQuestion key={questionIndex} questionData={question} />
							))}
					</div>
				</div>
			))}
		</>
	);
}
