import type { Entry } from "contentful";

import type { TypeFaqQuestionGroupSkeleton } from "../../@types/generated";
import { FaqFilterOption } from "./FaqFilterOption";
import { FaqQuestionGroup } from "./FaqQuestionGroup";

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
				count: group.fields.questions?.length ?? 0,
			};
		});

	const allQuestionsCount = groups.reduce((acc, group) => {
		return acc + (group?.fields.questions?.length ?? 0);
	}, 0);

	return (
		<div>
			<div>
				<div>
					<FaqFilterOption title="All" count={allQuestionsCount} isSelected />
					{filterOptions.map((option, index) => (
						<FaqFilterOption
							key={index}
							title={option.label}
							count={option.count}
							isSelected={false}
						/>
					))}
				</div>
			</div>
			<div className="flex flex-col gap-5 md:gap-8">
				{groups.map((group, index) => (
					<FaqQuestionGroup key={index} questionGroups={group ? [group] : []} />
				))}
			</div>
		</div>
	);
}
