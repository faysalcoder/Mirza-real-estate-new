import { Header } from "@/components/layout/Header";

export default function Home() {
  return (
    <>
      <Header variant="transparent" />
      <main id="main" className="bg-ink pt-32 text-white">
        <div className="p-10">
          <h1 className="text-4xl">Mirza Real Estate</h1>
        </div>
      </main>
    </>
  );
}
