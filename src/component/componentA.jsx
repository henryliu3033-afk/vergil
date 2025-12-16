import React from "react";

function Component({ profile, name, email }) {
  return (
    <>
      <div className="bg-neutral-900 p-6 rounded-lg shadow-md max-w-3xl hover:scale-105 transition-transform duration-300 hover:shadow-white  cursor-pointer s">
        <div className="mb-4 w-full flex flex-col gap-2">
          <h2 className="text-2xl font-semibold mb-2">{profile}</h2>
          <p>
            <span className="font-bold text-neutral-100">Name:</span>
            {name}
          </p>
          <p>
            <span className="font-bold text-neutral-100">Email:</span>
            {email}
          </p>
        </div>
      </div>
    </>
  );
}

export default Component;
