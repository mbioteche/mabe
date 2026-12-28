import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";
import type { TypeFaqQuestionSkeleton } from "./TypeFaqQuestion";

/**
 * Fields type definition for content type 'TypeFaqQuestionGroup'
 * @name TypeFaqQuestionGroupFields
 * @type {TypeFaqQuestionGroupFields}
 * @memberof TypeFaqQuestionGroup
 */
export interface TypeFaqQuestionGroupFields {
	/**
	 * Field type definition for field 'title' (title)
	 * @name title
	 * @localized false
	 */
	title: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'filterTitle' (filterTitle)
	 * @name filterTitle
	 * @localized false
	 */
	filterTitle: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'questions' (questions)
	 * @name questions
	 * @localized false
	 */
	questions: EntryFieldTypes.Array<
		EntryFieldTypes.EntryLink<TypeFaqQuestionSkeleton>
	>;
}

/**
 * Entry skeleton type definition for content type 'faqQuestionGroup' (FaqQuestionGroup)
 * @name TypeFaqQuestionGroupSkeleton
 * @type {TypeFaqQuestionGroupSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:30:10.207Z
 * @version 1
 */
export type TypeFaqQuestionGroupSkeleton = EntrySkeletonType<
	TypeFaqQuestionGroupFields,
	"faqQuestionGroup"
>;
/**
 * Entry type definition for content type 'faqQuestionGroup' (FaqQuestionGroup)
 * @name TypeFaqQuestionGroup
 * @type {TypeFaqQuestionGroup}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:30:10.207Z
 * @version 1
 */
export type TypeFaqQuestionGroup<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFaqQuestionGroupSkeleton, Modifiers, Locales>;

export function isTypeFaqQuestionGroup<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFaqQuestionGroup<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "faqQuestionGroup";
}
