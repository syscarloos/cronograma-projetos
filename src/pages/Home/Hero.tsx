import { useScrollTo } from "../../hooks/useScrollTo.ts"

import { WiDirectionUpRight } from 'react-icons/wi'

export default function Hero() {
  const { scrollTo } = useScrollTo()

  return (
    <section className="flex-1 flex flex-col justify-end px-12 pb-24 text-white">
      <span className="text-[1.5rem] font-extralight text-gray-300">
        Bancas 2026
      </span>

      <h1 className="text-6xl max-w-180 lg:text-8xl font-black leading-tight text-white drop-shadow-md">
        Descubra o que está sendo desenvolvido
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