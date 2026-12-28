import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";
import type { TypeFaqFurtherQuestionsLinkSkeleton } from "./TypeFaqFurtherQuestionsLink";

/**
 * Fields type definition for content type 'TypeFaqFurtherQuestions'
 * @name TypeFaqFurtherQuestionsFields
 * @type {TypeFaqFurtherQuestionsFields}
 * @memberof TypeFaqFurtherQuestions
 */
export interface TypeFaqFurtherQuestionsFields {
	/**
	 * Field type definition for field 'title' (title)
	 * @name title
	 * @localized false
	 */
	title: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'description' (description)
	 * @name description
	 * @localized false
	 */
	description: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'links' (links)
	 * @name links
	 * @localized false
	 */
	links?: EntryFieldTypes.Array<
		EntryFieldTypes.EntryLink<TypeFaqFurtherQuestionsLinkSkeleton>
	>;
}

/**
 * Entry skeleton type definition for content type 'faqFurtherQuestions' (FaqFurtherQuestions)
 * @name TypeFaqFurtherQuestionsSkeleton
 * @type {TypeFaqFurtherQuestionsSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:41:26.671Z
 * @version 1
 */
export type TypeFaqFurtherQuestionsSkeleton = EntrySkeletonType<
	TypeFaqFurtherQuestionsFields,
	"faqFurtherQuestions"
>;
/**
 * Entry type definition for content type 'faqFurtherQuestions' (FaqFurtherQuestions)
 * @name TypeFaqFurtherQuestions
 * @type {TypeFaqFurtherQuestions}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:41:26.671Z
 * @version 1
 */
export type TypeFaqFurtherQuestions<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFaqFurtherQuestionsSkeleton, Modifiers, Locales>;

export function isTypeFaqFurtherQuestions<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFaqFurtherQuestions<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "faqFurtherQuestions";
}
