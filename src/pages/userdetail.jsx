import Component from "../component/componentA.jsx";

function UserDetail() {
  return (
    <>
      <div className="bg-neutral-950 w-screen h-screen p-10 text-neutral-100 flex flex-col gap-7 items-center">
        <h1 className="text-4xl font-bold mb-6">User Detail</h1>
        <div className="grid grid-cols-3 gap-6 ">
          <Component
            profile="Profile Information"
            name="John Doe"
            email="john.doe@example.com"
            className="text-3xl"
          />
          <Component
            profile="Profile Information"
            name="John Doe"
            email="john.doe@example.com"
          />
          <Component
            profile="Profile Information"
            name="John Doe"
            email="john.doe@example.com"
          />
          <Component
            profile="Profile Information"
            name="John Doe"
            email="john.doe@example.com"
          />
          <Component
            profile="Profile Information"
            name="John Doe"
            email="john.doe@example.com"
          />
          <Component
            profile="Profile Information"
            name="John Doe"
            email="john.doe@example.com"
          />
        </div>
      </div>
    </>
  );
}
export default UserDetail;
