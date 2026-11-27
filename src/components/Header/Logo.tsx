import { FaCircleDot } from 'react-icons/fa6'

export default function Logo() {
	return (
		<div
			className="bg-[rgba(15,79,120,.55)] backdrop-blur-[6px] flex items-center gap-2 border rounded-br-xl border-[rgba(255,255,255,.35)] py-2.5 px-4"
		>
			<div>
				<strong className="text-xl">SENAC - RS</strong>

				<div
					className="font-extralight text-[.75rem] flex items-center justify-between gap-2"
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