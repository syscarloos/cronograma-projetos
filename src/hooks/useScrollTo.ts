export function useScrollTo() {
  function scrollTo(id: string) {
    const section = document.getElementById(id)
    section?.scrollIntoView({ behavior: "smooth" })
  }

  return { scrollTo }
}