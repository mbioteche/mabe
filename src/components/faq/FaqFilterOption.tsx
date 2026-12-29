export function FaqFilterOption({
	title,
	count,
	isSelected,
}: {
	title: string;
	count: number;
	isSelected?: boolean;
}) {
	return (
		<div className={`cursor-pointer ${isSelected ? "font-bold" : ""}`}>
			<div>{title}</div>
			<div>{count}</div>
		</div>
	);
}
