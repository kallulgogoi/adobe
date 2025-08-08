import { FaLongArrowAltDown } from "react-icons/fa";

const RecentTableSection = () => {
  const tables = [
    {
      recentfile: "Row Item Alpha",
      name: "Row Item Alpha",
      size: "470",
      date: "08-08-2025",
    },
    {
      recentfile: "Row Item Beta",
      name: "Row Item Alpha",
      size: "470",
      date: "08-08-2025",
    },
    {
      recentfile: "Row Item Gamma",
      name: "Row Item Alpha",
      size: "470",
      date: "08-08-2025",
    },
    {
      recentfile: "Row Item Alpha",
      name: "Row Item Alpha",
      size: "470",
      date: "08-08-2025",
    },
  ];
  return (
    <div className="p-6 bg-[#1a1a1a] shadow-md overflow-auto">
      <table className="min-w-full divide-y divide-gray-600">
        <thead className="bg-[#1D1D1D]">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-sm font-medium text-white uppercase tracking-wider"
            >
              <div className="flex items-center gap-2">
                Recent Files <FaLongArrowAltDown />
              </div>
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-sm font-medium text-white uppercase tracking-wider"
            >
              Name
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-sm font-medium text-white uppercase tracking-wider"
            >
              Size
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-sm font-medium text-white uppercase tracking-wider"
            >
              Date
            </th>
          </tr>
        </thead>
        {tables.map((mp) => {
          return (
            <tbody className="bg-[#1D1D1D] divide-y divide-gray-500">
              <tr className="hover:bg-[#2a2a2a] transition">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm  text-[#EBEBEB]">{mp.recentfile}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-[#EBEBEB]">{mp.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex text-sm font-medium text-[#EBEBEB]">
                    {mp.size}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-[#EBEBEB]">
                  {mp.date}
                </td>
              </tr>
            </tbody>
          );
        })}
      </table>
    </div>
  );
};

export default RecentTableSection;
