import Link from "next/link";

function About() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <nav>
        <Link href="/">Home</Link>
        <Link className="ml-4" href="/about">About</Link>
      </nav>
      <main className="flex flex-col gap-[16px] row-start-2 items-center sm:items-start">
        <h1 className="text-2xl font-semibold">About Page</h1>
        <p>This is the about page of the application.</p>
      </main>
    </div>
  );
}

export default About;
