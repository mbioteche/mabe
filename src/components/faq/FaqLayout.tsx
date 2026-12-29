"use client";

import type { Entry } from "contentful";
import { useState } from "react";

import type { TypeFaqQuestionGroupSkeleton } from "../../@types/generated";
import { FaqFilterOption } from "./FaqFilterOption";
import { FaqQuestionGroup } from "./FaqQuestionGroup";

type FaqGroup = Entry<
	TypeFaqQuestionGroupSkeleton,
	"WITHOUT_UNRESOLVABLE_LINKS",
	string
>;

export function FaqLayout({ groups }: { groups: (FaqGroup | undefined)[] }) {
	const [activeFilter, setActiveFilter] = useState<string | null>(null);

	const availableGroups = groups.filter(
		(group): group is FaqGroup => group !== undefined,
	);

	if (availableGroups.length === 0) {
		return null;
	}

	const filterOptions = availableGroups.map((group) => ({
		label: group.fields.filterTitle ?? group.fields.title ?? "",
		value: group.fields.title ?? "",
		count: group.fields.questions?.length ?? 0,
	}));

	const allQuestionsCount = filterOptions.reduce(
		(total, option) => total + option.count,
		0,
	);

	const visibleGroups =
		activeFilter === null
			? availableGroups
			: availableGroups.filter((group) => group.fields.title === activeFilter);

	function toggleFilter(filter: string) {
		setActiveFilter((current) => (current === filter ? null : filter));
	}

	return (
		<div className="flex flex-col gap-5 lg:gap-8">
			<div className="flex flex-col gap-2">
				<FaqFilterOption
					title="All"
					count={allQuestionsCount}
					isSelected={activeFilter === null}
					onSelect={() => setActiveFilter(null)}
				/>
				{filterOptions.map((option) => (
					<FaqFilterOption
						key={option.value}
						title={option.label}
						count={option.count}
						isSelected={activeFilter === option.value}
						onSelect={() => toggleFilter(option.value)}
					/>
				))}
			</div>
			{visibleGroups.map((group) => (
				<FaqQuestionGroup key={group.sys.id} questionGroups={[group]} />
			))}
		</div>
	);
}
