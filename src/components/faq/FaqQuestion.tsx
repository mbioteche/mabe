"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import clsx from "clsx";
import type { Entry } from "contentful";
import { useId, useState } from "react";

import type { TypeFaqQuestionSkeleton } from "../../@types/generated";
import { renderOptions } from "../../utils/RenderOptions";

export function FaqQuestion({
	questionData,
}: {
	questionData:
		| Entry<TypeFaqQuestionSkeleton, "WITHOUT_UNRESOLVABLE_LINKS", string>
		| undefined;
}) {
	const [isOpen, setIsOpen] = useState(false);
	const answerId = useId();

	if (!questionData) {
		return null;
	}

	const { question, answer } = questionData.fields;

	return (
		<div className="w-full rounded-xl border-[1px] border-[#cccccc]">
			<button
				type="button"
				aria-expanded={isOpen}
				aria-controls={answerId}
				onClick={() => setIsOpen((open) => !open)}
				className="flex min-h-[44px] w-full flex-row items-center justify-between gap-4 px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222] lg:min-h-[52px] lg:px-6"
			>
				<span className="mabe-h5sb">{question}</span>
				<span aria-hidden="true" className="relative size-4 shrink-0 lg:size-5">
					<span className="absolute left-1/2 top-1/2 h-0.5 w-full -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#555555] lg:h-[3px]" />
					<span
						className={clsx(
							"absolute left-1/2 top-1/2 h-0.5 w-full -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#555555] transition-transform duration-300 motion-reduce:transition-none lg:h-[3px]",
							!isOpen && "rotate-90",
						)}
					/>
				</span>
			</button>
			<div
				id={answerId}
				aria-hidden={!isOpen}
				className={clsx(
					"grid px-4 transition-[grid-template-rows,padding] duration-300 motion-reduce:transition-none lg:px-6",
					isOpen ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr] pb-0",
				)}
			>
				<div className="min-h-0 overflow-hidden">
					<div
						className={clsx(
							"mabe-h6 prose max-w-none leading-[24px] transition-[opacity,visibility] duration-300 lg:prose-xl motion-reduce:transition-none",
							isOpen ? "visible opacity-100" : "invisible opacity-0",
						)}
					>
						{documentToReactComponents(answer, renderOptions)}
					</div>
				</div>
			</div>
		</div>
	);
}
