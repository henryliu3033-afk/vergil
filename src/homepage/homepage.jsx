import { useState } from "react";

function HomePage() {
  return (
    <div className=" homepage-container w-screen h-screen flex flex-col items-center bg-neutral-950 shadow-lg p-10 justify-center gap-10  ">
      <h1 className="text-4xl font-bold text-neutral-100">
        Welcome to Vergil's APP Center
      </h1>

      <p className="text-3xl text-neutral-400">
        Select an option from the navigation menu to get started.
      </p>
    </div>
  );
}

export default HomePage;
