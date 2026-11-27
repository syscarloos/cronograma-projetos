interface IWarnProps {
    children: React.ReactNode
}

export default function Warn({ children }: IWarnProps) {
    return (
        <div
            className="bg-[#ffffff1f] text-white py-4 px-4 rounded-lg border border-[#ffffff4d] max-w-150"
        >
            {children}
        </div>
    )
}