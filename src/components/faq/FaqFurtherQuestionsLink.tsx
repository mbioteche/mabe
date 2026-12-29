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
		<Link href={`${link}`}>
			<div className="relative size-10">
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
			<div>{name}</div>
			<div>{description}</div>
		</Link>
	);
}
