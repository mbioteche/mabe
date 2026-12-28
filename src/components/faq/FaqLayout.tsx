import type { Entry } from "contentful";

import type { TypeFaqQuestionGroupSkeleton } from "../../@types/generated";

export function FaqLayout({
	groups,
}: {
	groups: (
		| Entry<TypeFaqQuestionGroupSkeleton, "WITHOUT_UNRESOLVABLE_LINKS", string>
		| undefined
	)[];
}) {
	if (groups.length === 0) {
		return null;
	}

	const filterOptions = groups
		.filter((group) => !!group)
		.map((group) => {
			return {
				label: group.fields.filterTitle ?? "",
				value: group.fields.title ?? "",
			};
		});

	return (
		<div className="container-mabe">
			<div>
				Filter side
				<div>
					All option
					{filterOptions.map((option, index) => (
						<div key={index}>
							<p>{option.label}</p>
						</div>
					))}
				</div>
			</div>
			<div>Questions</div>
		</div>
	);
}
