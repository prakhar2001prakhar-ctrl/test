"use client";

import { useEffect, useState } from "react";
import { Plus, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Button from "./Button";
import AddDocument from "./AddDocument";
import AddFolder from "./AddFolder";


interface Item {
  id: number;
  name: string;
  type: "folder" | "document";
  created_at: string;
  file_size: string | null;
}

interface TableProps {}

export default function Table({}: TableProps) {
  const [data, setData] = useState<Item[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);

 const fetchData = () => {
   fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/list`)
     .then((res) => res.json())
     .then((items: Item[]) => setData(items))
     .catch((err) => console.error(err));
 };

 useEffect(() => {
   fetchData();
 }, []);


  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const totalPages = Math.ceil(filtered.length / limit);
  const start = (currentPage - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
        <div className="relative w-1/3">
          <input
            type="text"
            placeholder="Search..."
            className="pl-8 pr-3 py-1 border rounded w-2/3"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
          <div className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-4 h-4" />
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <AddDocument onAdd={fetchData} />
          <AddFolder onAdd={fetchData} />
          {/* <Button label="Add Document" icon={<Plus className="w-4 h-4" />} /> */}
        </div>
      </div>
      <table className="w-full border border-gray-200">
        <thead className="bg-[#0A09B7] text-white">
          <tr>
            <th className="px-4 py-2 text-left">Sr no</th>
            <th className="px-4 py-2 text-left">Name</th>

            <th className="px-4 py-2 text-left">Created At</th>
            <th className="px-4 py-2 text-left">Size</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((item, index) => (
            <tr
              key={`${item.type}-${item.id}`}
              className="hover:bg-gray-100 transition">
              <td className="px-4 py-2">
                {" "}
                {(currentPage - 1) * limit + index + 1}
              </td>
              <td className="px-4 py-2">
                {item.type === "folder" ? "📁" : "📄"} {item.name}
              </td>

              <td className="px-4 py-2">
                {new Date(item.created_at).toLocaleString()}
              </td>
              <td className="px-4 py-2">
                {item.type === "document"
                  ? `${item?.file_size || "N/A"} kB`
                  : "-"}
              </td>
            </tr>
          ))}
          {paginated.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-2 text-center text-gray-500">
                No items found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="flex gap-2  justify-between items-center">
        <div className="flex items-center gap-2">
          <label>Items per page:</label>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border rounded px-2 py-1">
            {[5, 10, 15, 20].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 border rounded disabled:opacity-50">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span>
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 border rounded disabled:opacity-50">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
