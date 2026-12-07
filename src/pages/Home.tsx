import { Seo } from "@/components/Seo"
import { OpenPractice } from "@/components/home/OpenPractice"
import { homeRoute } from "@/content/clientRoutes"

export function Home() {
  return (
    <>
      <Seo {...homeRoute} />
      <OpenPractice />
    </>
  )
}
