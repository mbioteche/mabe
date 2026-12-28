import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";
import type { TypeFooterLinkGroupSkeleton } from "./TypeFooterLinkGroup";

/**
 * Fields type definition for content type 'TypeNewFooter'
 * @name TypeNewFooterFields
 * @type {TypeNewFooterFields}
 * @memberof TypeNewFooter
 */
export interface TypeNewFooterFields {
	/**
	 * Field type definition for field 'title' (title)
	 * @name title
	 * @localized false
	 */
	title: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'linkGroups' (linkGroups)
	 * @name linkGroups
	 * @localized false
	 */
	linkGroups: EntryFieldTypes.Array<
		EntryFieldTypes.EntryLink<TypeFooterLinkGroupSkeleton>
	>;
}

/**
 * Entry skeleton type definition for content type 'newFooter' (NewFooter)
 * @name TypeNewFooterSkeleton
 * @type {TypeNewFooterSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-18T19:19:04.527Z
 * @version 19
 */
export type TypeNewFooterSkeleton = EntrySkeletonType<
	TypeNewFooterFields,
	"newFooter"
>;
/**
 * Entry type definition for content type 'newFooter' (NewFooter)
 * @name TypeNewFooter
 * @type {TypeNewFooter}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-18T19:19:04.527Z
 * @version 19
 */
export type TypeNewFooter<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeNewFooterSkeleton, Modifiers, Locales>;

export function isTypeNewFooter<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeNewFooter<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "newFooter";
}
