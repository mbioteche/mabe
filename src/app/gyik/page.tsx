import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "GYIK | Magyar Biotechnológus-hallgatók Egyesülete",
};

export default function FaqPage() {
	return (
		<div className="flex flex-col gap-5 md:gap-10">
			<div className="flex flex-col gap-4">
				<h1 className="mabe-h3b">Gyakran ismételt kérdések</h1>
				<h2 className="mabe-h4">
					Ha kérdéseid vannak a MaBE-vel kapcsolatban, legyen szó a tagságról,
					eseményeinkről vagy közösségünkről, itt megtalálod a leggyakoribb
					kérdésekre a válaszokat.
				</h2>
			</div>

			<div>
				Placeholder for FAQ content. This section will contain a list of
				frequently asked questions and their answers, providing valuable
				information to users seeking guidance about the organization, its
				events, membership, and community involvement.
			</div>

			<div>
				Placeholder for additional FAQ content. This section can include links
				to relevant resources, contact information for further inquiries, and
				any other pertinent details that may assist users in finding the
				information they need.
			</div>
		</div>
	);
}
