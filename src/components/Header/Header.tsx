import Logo from "./Logo.tsx"
import Actions from "./Actions.tsx"
import Foreground from "./Foreground.tsx"
import backgroundImage from "../../assets/bg1.jpeg"

export default function Header() {
  return (
    <header
      className="relative h-[85vh] grid items-end bg-linear-180 from-[#145f87] to-[#0a2f4a] bg-no-repeat bg-cover bg-center before:content-[''] before:absolute before:inset-0 before:bg-[rgba(10,47,74,0.88)] before:z-1 text-white"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >

      <div className="absolute inset-x-0 top-0 bottom-auto flex justify-between items-center py-5 px-6 z-3">
        <Logo />
        <Actions />
      </div>

      <Foreground />
    </header>
  )
}