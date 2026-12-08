export default function Custom404() {
  return (
    <main className="pt-12">
      <div id="notfound" className="min-h-screen">
        <div className="notfound">
          <div className="notfound-404 text-center text-zinc-700 z-10">
            <h1 className="font-light uppercase text-7xl mb-3">Oops!</h1>
            <h2>404 - The Page can't be found, sorry for inconvenience</h2>
          </div>
          <div className="text-center mx-auto mt-8">
            <a className="bg-blue-600 text-white px-6 py-2 rounded" href="/">
              Go back
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
