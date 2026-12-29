"use client";

import clsx from "clsx";

export function FaqFilterOption({
	title,
	count,
	isSelected,
	onSelect,
}: {
	title: string;
	count: number;
	isSelected?: boolean;
	onSelect?: () => void;
}) {
	return (
		<button
			type="button"
			aria-pressed={isSelected}
			className={clsx(
				"mabe-h5sb flex cursor-pointer flex-row items-center justify-between gap-3 rounded-2xl border-[1px] px-4 py-3 text-left transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]",
				isSelected
					? "border-[#00AB96] bg-[#00AB96] text-white"
					: "border-[#CCCCCC]",
			)}
			onClick={onSelect}
		>
			<span>{title}</span>
			<span
				className={clsx(
					"flex size-fit min-w-5 flex-row items-center justify-center rounded-2xl px-1 lg:min-w-6",
					isSelected ? "bg-white text-[#00AB96]" : "bg-[#EAEAEA]",
				)}
			>
				{count}
			</span>
		</button>
	);
}
