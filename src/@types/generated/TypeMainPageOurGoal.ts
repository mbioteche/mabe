import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";

/**
 * Fields type definition for content type 'TypeMainPageOurGoal'
 * @name TypeMainPageOurGoalFields
 * @type {TypeMainPageOurGoalFields}
 * @memberof TypeMainPageOurGoal
 */
export interface TypeMainPageOurGoalFields {
	/**
	 * Field type definition for field 'title' (title)
	 * @name title
	 * @localized false
	 */
	title: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'image' (image)
	 * @name image
	 * @localized false
	 */
	image: EntryFieldTypes.AssetLink;
}

/**
 * Entry skeleton type definition for content type 'mainPageOurGoal' (MainPageOurGoal)
 * @name TypeMainPageOurGoalSkeleton
 * @type {TypeMainPageOurGoalSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-19T15:57:29.149Z
 * @version 1
 */
export type TypeMainPageOurGoalSkeleton = EntrySkeletonType<
	TypeMainPageOurGoalFields,
	"mainPageOurGoal"
>;
/**
 * Entry type definition for content type 'mainPageOurGoal' (MainPageOurGoal)
 * @name TypeMainPageOurGoal
 * @type {TypeMainPageOurGoal}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-19T15:57:29.149Z
 * @version 1
 */
export type TypeMainPageOurGoal<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeMainPageOurGoalSkeleton, Modifiers, Locales>;

export function isTypeMainPageOurGoal<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeMainPageOurGoal<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "mainPageOurGoal";
}
