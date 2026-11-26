interface IWarnProps {
    children: React.ReactNode
}

export default function Warn({ children }: IWarnProps) {
    return (
        <div
            className="bg-[#4098be] text-white py-2.5 px-4 rounded-lg grid grid-cols-[1.5rem_1fr] items-center gap-2 border border-[#6eb4d7] max-w-250"
        >
            {children}
        </div>
    )
}