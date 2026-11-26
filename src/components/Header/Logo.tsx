import { FaCircleDot } from 'react-icons/fa6'

interface ILogoProps {
	size?: number
}

export default function Logo({ size }: ILogoProps) {
	return (
		<div
			className="flex items-center gap-2 border-b border-r rounded-br-lg border-gray-600 py-4 px-6"
		>
			<svg viewBox="0 0 34 40" fill="none" width={size ? size : "34"} stroke="currentColor" strokeWidth={3}><path d="M17 2 31 12v16L17 38 3 28V12Z"></path><path d="m17 11 6 9-6 9-6-9Z" fill="currentColor"></path></svg>

			<div>
				<strong className="text-3xl">Cronograma</strong>

				<div
					className="font-extralight text-sm flex items-center justify-between gap-2"
				>
					<p className="tracking-[.125rem]">PD1</p>
					<FaCircleDot size={6} />
					<p className="tracking-[.125rem]">PD2</p>
					<FaCircleDot size={6} />
					<p className="tracking-[.125rem]">PI</p>
				</div>

			</div>

		</div>
	)
}