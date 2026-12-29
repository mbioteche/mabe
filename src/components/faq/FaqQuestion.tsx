import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import type { Entry } from "contentful";

import type { TypeFaqQuestionSkeleton } from "../../@types/generated";
import { renderOptions } from "../../utils/RenderOptions";

export function FaqQuestion({
	questionData,
}: {
	questionData:
		| Entry<TypeFaqQuestionSkeleton, "WITHOUT_UNRESOLVABLE_LINKS", string>
		| undefined;
}) {
	if (!questionData) {
		return null;
	}

	const { question, answer } = questionData.fields;

	return (
		<div>
			<div>{question}</div>
			<div className="prose mb-10 max-w-none leading-[24px] lg:prose-xl">
				{documentToReactComponents(answer, renderOptions)}
			</div>
		</div>
	);
}
