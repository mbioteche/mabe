import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";

/**
 * Fields type definition for content type 'TypeFaqFurtherQuestionsLink'
 * @name TypeFaqFurtherQuestionsLinkFields
 * @type {TypeFaqFurtherQuestionsLinkFields}
 * @memberof TypeFaqFurtherQuestionsLink
 */
export interface TypeFaqFurtherQuestionsLinkFields {
	/**
	 * Field type definition for field 'icon' (icon)
	 * @name icon
	 * @localized false
	 */
	icon: EntryFieldTypes.AssetLink;
	/**
	 * Field type definition for field 'name' (name)
	 * @name name
	 * @localized false
	 */
	name: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'description' (description)
	 * @name description
	 * @localized false
	 */
	description: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'link' (link)
	 * @name link
	 * @localized false
	 */
	link: EntryFieldTypes.Symbol;
}

/**
 * Entry skeleton type definition for content type 'faqFurtherQuestionsLink' (FaqFurtherQuestionsLink)
 * @name TypeFaqFurtherQuestionsLinkSkeleton
 * @type {TypeFaqFurtherQuestionsLinkSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:36:54.782Z
 * @version 1
 */
export type TypeFaqFurtherQuestionsLinkSkeleton = EntrySkeletonType<
	TypeFaqFurtherQuestionsLinkFields,
	"faqFurtherQuestionsLink"
>;
/**
 * Entry type definition for content type 'faqFurtherQuestionsLink' (FaqFurtherQuestionsLink)
 * @name TypeFaqFurtherQuestionsLink
 * @type {TypeFaqFurtherQuestionsLink}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:36:54.782Z
 * @version 1
 */
export type TypeFaqFurtherQuestionsLink<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFaqFurtherQuestionsLinkSkeleton, Modifiers, Locales>;

export function isTypeFaqFurtherQuestionsLink<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFaqFurtherQuestionsLink<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "faqFurtherQuestionsLink";
}
