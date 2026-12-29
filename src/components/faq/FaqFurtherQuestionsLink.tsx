import type { Entry } from "contentful";
import Image from "next/image";
import Link from "next/link";

import type { TypeFaqFurtherQuestionsLinkSkeleton } from "../../@types/generated";

export function FaqFurtherQuestionsLink({
	linkData,
}: {
	linkData:
		| Entry<
				TypeFaqFurtherQuestionsLinkSkeleton,
				"WITHOUT_UNRESOLVABLE_LINKS",
				string
		  >
		| undefined;
}) {
	if (!linkData) {
		return null;
	}

	const { name, icon, description, link } = linkData.fields;

	return (
		<Link
			href={`${link}`}
			target="_blank"
			className="flex h-full items-center gap-2 rounded-xl bg-white px-3 py-2 lg:flex-col lg:px-8 lg:py-4"
		>
			<div className="relative size-8 lg:size-10">
				<Image
					src={
						icon?.fields.file
							? `https:${icon?.fields?.file?.url}`
							: "/missing_img.png"
					}
					className="w-full object-contain"
					fill
					alt={`${name || "Link"} borítóképe`}
				/>
			</div>
			<div>
				<p className="mabe-h6sb lg:text-center">{name}</p>
				<p className="mabe-h6 mt-1 hidden text-center lg:block">
					{description}
				</p>
			</div>
		</Link>
	);
}
