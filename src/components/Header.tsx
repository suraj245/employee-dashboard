export default function Header() {

  return (

    <header className="bg-black text-white px-8 py-5 shadow-lg">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold">

            Employee Dashboard

          </h1>

          <p className="text-gray-300 mt-1">

            Manage Employees Efficiently

          </p>

        </div>

        <div className="bg-white text-black px-4 py-2 rounded-lg font-semibold">

          Admin Panel

        </div>

      </div>

    </header>

  );

}