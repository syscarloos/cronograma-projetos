import { useScrollTo } from "../../hooks/useScrollTo.ts"

import { WiDirectionUpRight } from 'react-icons/wi'

export default function Foreground() {
  const { scrollTo } = useScrollTo()

  return (
    <section className="flex-1 flex flex-col justify-end px-12 pb-24 pt-28 text-white z-2">
      <h1 className="font-black leading-tight text-white drop-shadow-md font-[Teko] text-[clamp(64px,11vw,8rem)]">
        <span className="block">Descubra o </span>
        <span className="block pl-14 text-[#bfe3f7]">que está sendo </span>
        <span className="block">desenvolvido</span>
      </h1>

      <p className="max-w-120 text-[1.25rem] mt-4 font-light text-gray-200">
        Consulte a programação completa, escolha uma data e acompanhe os projetos, horários e locais de apresentação.
      </p>

      <button
        className="flex items-center self-start border-b border-white cursor-pointer mt-6 font-medium gap-1 hover:text-gray-300 hover:border-gray-300 transition-colors"
        onClick={() => scrollTo('cronograma')}
      >
        <WiDirectionUpRight size={28} />
        <span>Ver cronograma</span>
      </button>
    </section>
  )
}