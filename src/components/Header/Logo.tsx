import { FaCircleDot } from 'react-icons/fa6'

export default function Logo() {
	return (
		<div
			className="flex items-center gap-2 border-b border-r rounded-br-lg border-gray-600 py-4 px-6"
		>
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