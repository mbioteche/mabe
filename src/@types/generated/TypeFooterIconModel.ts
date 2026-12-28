import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";

/**
 * Fields type definition for content type 'TypeFooterIconModel'
 * @name TypeFooterIconModelFields
 * @type {TypeFooterIconModelFields}
 * @memberof TypeFooterIconModel
 */
export interface TypeFooterIconModelFields {
	/**
	 * Field type definition for field 'link' (link)
	 * @name link
	 * @localized false
	 */
	link: EntryFieldTypes.Text;
	/**
	 * Field type definition for field 'icon' (icon)
	 * @name icon
	 * @localized false
	 * @summary Use svg icons!
	 */
	icon: EntryFieldTypes.AssetLink;
}

/**
 * Entry skeleton type definition for content type 'footerIconModel' (FooterIconModel)
 * @name TypeFooterIconModelSkeleton
 * @type {TypeFooterIconModelSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-18T19:26:46.838Z
 * @version 1
 */
export type TypeFooterIconModelSkeleton = EntrySkeletonType<
	TypeFooterIconModelFields,
	"footerIconModel"
>;
/**
 * Entry type definition for content type 'footerIconModel' (FooterIconModel)
 * @name TypeFooterIconModel
 * @type {TypeFooterIconModel}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-18T19:26:46.838Z
 * @version 1
 */
export type TypeFooterIconModel<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFooterIconModelSkeleton, Modifiers, Locales>;

export function isTypeFooterIconModel<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFooterIconModel<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "footerIconModel";
}
