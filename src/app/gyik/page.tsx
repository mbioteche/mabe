import type { Metadata } from "next";

import { FaqFurtherQuestionsLayout } from "../../components/faq/FaqFurtherQuestionsLayout";
import { FaqLayout } from "../../components/faq/FaqLayout";
import { getFaqPage } from "../../utils/contentful";

export const metadata: Metadata = {
	title: "GYIK | Magyar Biotechnológus-hallgatók Egyesülete",
};

export default async function FaqPage() {
	const pageData = await getFaqPage();

	const { groups, furtherQuestions } = pageData;

	return (
		<div className="mb-4 flex flex-col gap-5 lg:mb-8 lg:gap-10">
			<div className="flex flex-col gap-4">
				<h1 className="mabe-h3b">Gyakran ismételt kérdések</h1>
				<h2 className="mabe-h4">
					Ha kérdéseid vannak a MaBE-vel kapcsolatban, legyen szó a tagságról,
					eseményeinkről vagy közösségünkről, itt megtalálod a leggyakoribb
					kérdésekre a válaszokat.
				</h2>
			</div>
			<FaqLayout groups={groups ?? []} />
			<FaqFurtherQuestionsLayout furtherQuestions={furtherQuestions} />
		</div>
	);
}
