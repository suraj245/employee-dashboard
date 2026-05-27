type DashboardStatsProps = {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
};

export default function DashboardStats({
  totalEmployees,
  activeEmployees,
  inactiveEmployees
}: DashboardStatsProps) {

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees
    },
    {
      title: "Active Employees",
      value: activeEmployees
    },
    {
      title: "Inactive Employees",
      value: inactiveEmployees
    }
  ];

  return (

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {

        stats.map((stat, index) => (

          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md"
          >

            <h2 className="text-gray-500 text-lg">

              {stat.title}

            </h2>

            <p className="text-4xl font-bold mt-3">

              {stat.value}

            </p>

          </div>

        ))

      }

    </div>

  );

}