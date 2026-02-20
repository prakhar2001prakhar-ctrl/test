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
import { Upload } from "lucide-react";

type Props = {
  onAdd: () => void;
};

export default function AddDocument({ onAdd }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async () => {
    if (!file) {
      setError("Please select a file");
      return;
    }

    const fileData = {
      name: file.name,
      file_size: Math.round(file.size / 1024), // convert bytes to KB

      file_type: file.type || "unknown",
    };
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/documents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(fileData),
    })
      .then(onAdd)

      .catch((err) => console.error(err));

    setFile(null);
    setError("");
    setIsOpen(false); // close modal
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          // reset when modal closes
          setFile(null);
          setError("");
        }
      }}>
      <DialogTrigger asChild>
        <Button
          label="Upload Files"
          variant="secondary"
          icon={<Upload className="w-4 h-4" />}
        />
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Document</DialogTitle>
        </DialogHeader>

        <div className="mt-4 flex flex-col gap-2">
          <input
            type="file"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setError("");
            }}
            className="border px-3 py-2 rounded w-full"
          />
          {file && (
            <div className="text-sm text-gray-600">
              Selected: {file.name} ({(file.size / 1024).toFixed(2)} kB,{" "}
              {file.type})
            </div>
          )}
          {error && <span className="text-red-500 text-sm">{error}</span>}

          <button
            onClick={handleSubmit}
            className="mt-2 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Submit
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
