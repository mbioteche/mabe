import type { Entry } from "contentful";
import Image from "next/image";

import dots3 from "@/assets/images/dots-3.png";
import dots4 from "@/assets/images/dots-4.png";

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
		<div className="relative flex flex-col gap-6 rounded-2xl bg-[#025C51] p-4 lg:p-[30px]">
			<div className="absolute left-5 top-5 z-0 hidden h-[84px] w-[100px] lg:block">
				<Image src={dots4} fill alt="4 Dots" />
			</div>
			<div className="absolute right-[16px] top-[76px] z-0 h-[56px] w-[72px] lg:right-[30px] lg:top-[50px] lg:h-[86px] lg:w-[111px]">
				<Image src={dots3} fill alt="3 Dots" />
			</div>
			<div className="z-10 flex w-full flex-col items-center gap-2 text-white">
				<h3 className="mabe-h3b">{title}</h3>
				<p className="mabe-h5sb max-w-[520px] text-center">{description}</p>
			</div>
			<div className="z-10 flex flex-wrap justify-center gap-3 lg:gap-5">
				{links?.filter(Boolean).map((link, index) => (
					<div
						key={index}
						className="min-w-0 basis-[calc((100%-0.75rem)/2)] lg:basis-[calc((100%-3.75rem)/4)]"
					>
						<FaqFurtherQuestionsLink linkData={link} />
					</div>
				))}
			</div>
		</div>
	);
}
