import type {
	ChainModifiers,
	Entry,
	EntryFieldTypes,
	EntrySkeletonType,
	LocaleCode,
} from "contentful";

/**
 * Fields type definition for content type 'TypeFooterTextLinkModel'
 * @name TypeFooterTextLinkModelFields
 * @type {TypeFooterTextLinkModelFields}
 * @memberof TypeFooterTextLinkModel
 */
export interface TypeFooterTextLinkModelFields {
	/**
	 * Field type definition for field 'label' (label)
	 * @name label
	 * @localized false
	 */
	label: EntryFieldTypes.Symbol;
	/**
	 * Field type definition for field 'link' (link)
	 * @name link
	 * @localized false
	 */
	link: EntryFieldTypes.Text;
}

/**
 * Entry skeleton type definition for content type 'footerTextLinkModel' (FooterTextLinkModel)
 * @name TypeFooterTextLinkModelSkeleton
 * @type {TypeFooterTextLinkModelSkeleton}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-18T19:25:08.294Z
 * @version 1
 */
export type TypeFooterTextLinkModelSkeleton = EntrySkeletonType<
	TypeFooterTextLinkModelFields,
	"footerTextLinkModel"
>;
/**
 * Entry type definition for content type 'footerTextLinkModel' (FooterTextLinkModel)
 * @name TypeFooterTextLinkModel
 * @type {TypeFooterTextLinkModel}
 * @author 60eVEYFTrEErIj0EqwgdDG
 * @since 2025-02-18T19:25:08.294Z
 * @version 1
 */
export type TypeFooterTextLinkModel<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
> = Entry<TypeFooterTextLinkModelSkeleton, Modifiers, Locales>;

export function isTypeFooterTextLinkModel<
	Modifiers extends ChainModifiers,
	Locales extends LocaleCode,
>(
	entry: Entry<EntrySkeletonType, Modifiers, Locales>,
): entry is TypeFooterTextLinkModel<Modifiers, Locales> {
	return entry.sys.contentType.sys.id === "footerTextLinkModel";
}
