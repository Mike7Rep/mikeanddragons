// app/page.tsx

import ThreeCanvas from "./ThreeCanvas"



export default function Page() {
  return (
    <main className={"h-screen w-screen"}>
      <div className={"grid grid-cols-12 gap-4"}>
        <h1 className={"col-span-12 py-4 text-center"}>Mike & Dragons</h1>
        <div className={"col-span-2 border-r border-foreground/25 text-center min-h-50 w-40"}>
          <p>NAV</p>
        </div>
        <div className={"col-span-10 text-center"}>
          <p>SCREEN</p>
          <section className={"min-h-200"}>
          {/*  HIER SOLL DER THREE CANVAS REIN*/}
            <ThreeCanvas />

          </section>
        </div>
      </div>
    </main>
  )
}
