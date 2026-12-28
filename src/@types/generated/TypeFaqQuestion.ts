import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";

/**
 * Fields type definition for content type 'TypeFaqQuestion'
 * @name TypeFaqQuestionFields
 * @type {TypeFaqQuestionFields}
 * @memberof TypeFaqQuestion
 */
export interface TypeFaqQuestionFields {
	/**
	 * Field type definition for field 'question' (question)
	 * @name question
	 * @localized false
	 */
	question: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'answer' (answer)
	 * @name answer
	 * @localized false
	 */
	answer: EntryFieldTypes.RichText;
}

/**
 * Entry skeleton type definition for content type 'faqQuestion' (FaqQuestion)
 * @name TypeFaqQuestionSkeleton
 * @type {TypeFaqQuestionSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:25:50.905Z
 * @version 3
 */
export type TypeFaqQuestionSkeleton = EntrySkeletonType<
	TypeFaqQuestionFields,
	"faqQuestion"
>;
/**
 * Entry type definition for content type 'faqQuestion' (FaqQuestion)
 * @name TypeFaqQuestion
 * @type {TypeFaqQuestion}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2026-12-28T12:25:50.905Z
 * @version 3
 */
export type TypeFaqQuestion<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFaqQuestionSkeleton, Modifiers, Locales>;

export function isTypeFaqQuestion<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFaqQuestion<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "faqQuestion";
}
