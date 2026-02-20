import "./globals.css";
import { Plus } from "lucide-react";
import Button from "./custom/Button";
import Table from "./custom/Table";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen  gap-10 p-5">
      <div className="flex justify-between w-full  items-center">
        <div className="text-xl font-bold">Document Management</div>
      </div>
      <div>
        <Table />
      </div>
    </div>
  );
}
