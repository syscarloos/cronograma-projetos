import { useScrollTo } from '../../hooks/useScrollTo.ts'
import { WiDirectionUpRight } from 'react-icons/wi'

export default function Actions() {
  const { scrollTo } = useScrollTo()

  return (
    <div>
      <button
        className='flex items-center py-2 px-4 bg-white border border-[#b9b9b9] rounded-sm cursor-pointer shadow-sm hover:shadow-white transition text-[#14151a]'
        onClick={() => scrollTo('cronograma')}
      >
        <WiDirectionUpRight size={24} className='mt-1' />
        <p className='uppercase font-semibold text-sm'>Ver cronograma</p>
      </button>
    </div>
  )
}