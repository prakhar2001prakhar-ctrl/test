"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import Button from "./Button";
import { Plus } from "lucide-react";
type Props = {
  onAdd: () => void;
};

export default function AddFolder({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const handleSubmit = async () => {
    if (!name.trim()) {
      setError("Folder name cannot be empty");
      return;
    }

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/folders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: name.trim() }),
    })
      .then(onAdd)

      .catch((err) => console.error(err));

    setName("");
    setError("");
    setIsOpen(false);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          // reset when modal closes
          setName("");
          setError("");
          setError("");
        }
      }}>
      <DialogTrigger asChild>
        <Button label="Add New Folder" icon={<Plus className="w-4 h-4" />} />
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Document</DialogTitle>
        </DialogHeader>

        <div className="mt-4 flex flex-col gap-2">
          <input
            type="text"
            placeholder="Enter document name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {error && <span className="text-red-500 text-sm">{error}</span>}

          <button
            onClick={handleSubmit}
            className="mt-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Submit
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
