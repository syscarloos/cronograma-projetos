import Logo from "./Logo.tsx"
import Actions from "./Actions.tsx"

export default function Header() {
  return <header className="flex justify-between items-center pr-12 text-white">
    <Logo size={34}/>
    <Actions />
  </header>
}