import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";
import type { TypeFaqFurtherQuestionsSkeleton } from "./TypeFaqFurtherQuestions";
import type { TypeFaqQuestionGroupSkeleton } from "./TypeFaqQuestionGroup";

/**
 * Fields type definition for content type 'TypeFaqPage'
 * @name TypeFaqPageFields
 * @type {TypeFaqPageFields}
 * @memberof TypeFaqPage
 */
export interface TypeFaqPageFields {
	/**
	 * Field type definition for field 'title' (title)
	 * @name title
	 * @localized false
	 */
	title: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'groups' (groups)
	 * @name groups
	 * @localized false
	 */
	groups: EntryFieldTypes.Array<
		EntryFieldTypes.EntryLink<TypeFaqQuestionGroupSkeleton>
	>;
	/**
	 * Field type definition for field 'furtherQuestions' (furtherQuestions)
	 * @name furtherQuestions
	 * @localized false
	 */
	furtherQuestions: EntryFieldTypes.EntryLink<TypeFaqFurtherQuestionsSkeleton>;
}

/**
 * Entry skeleton type definition for content type 'faqPage' (FaqPage)
 * @name TypeFaqPageSkeleton
 * @type {TypeFaqPageSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:44:16.251Z
 * @version 3
 */
export type TypeFaqPageSkeleton = EntrySkeletonType<
	TypeFaqPageFields,
	"faqPage"
>;
/**
 * Entry type definition for content type 'faqPage' (FaqPage)
 * @name TypeFaqPage
 * @type {TypeFaqPage}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:44:16.251Z
 * @version 3
 */
export type TypeFaqPage<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFaqPageSkeleton, Modifiers, Locales>;

export function isTypeFaqPage<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFaqPage<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "faqPage";
}
