function DataDetail() {
  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen">
      {/* ===== Header ===== */}
      <header className="h-16 flex items-center justify-center border-b border-neutral-800">
        <h1 className="text-3xl font-bold">Data Detail Page</h1>
      </header>

      {/* ===== Content Area ===== */}
      <main className="p-8">
        <div className="grid grid-cols-12 gap-6 items-start">
          {/* 左侧主内容 */}
          <section className="col-span-9 bg-neutral-900 rounded-xl p-6">
            <div className="h-64 bg-neutral-800 rounded-lg flex flex-col items-center justify-center text-center gap-4 px-6">
              <h2 className="text-2xl font-semibold mb-3">Main Content</h2>

              <p className="text-neutral-400 max-w-md">
                This area can be used to display detailed information, tables,
                or any other content related to the selected data.
              </p>
            </div>
          </section>

          {/* 右侧 Card */}
          <aside className="col-span-3 bg-neutral-900 rounded-xl p-6 flex flex-col justify-center items-center gap-5 h-250">
            <h3 className="text-lg font-semibold mb-4">Summary</h3>

            <div className="space-y-3 text-sm text-neutral-300">
              <p>Records: 128</p>
              <p>Status: Active</p>
              <p>Updated: Today</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default DataDetail;
