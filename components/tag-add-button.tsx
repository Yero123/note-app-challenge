"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check, X, Plus } from "lucide-react";
import { createTag } from "@/lib/actions";

export default function TagAddButton({ onCreated }: { onCreated: () => void }) {
  const [creating, setCreating] = useState(false);
  const [value, setValue] = useState("");

  const handleCreate = async () => {
    if (!value.trim()) return;
    await createTag(value); 
    setValue("");
    setCreating(false);
    onCreated();
  };

  return (
    <div className="flex items-center gap-2">
      {!creating ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCreating(true)}
          className="rounded-full"
        >
          <Plus size={16} />
        </Button>
      ) : (
        <div className="flex items-center gap-2">
          <Input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="New tag..."
            className="h-4"
          />
          <Button size="sm" onClick={handleCreate} type="button" className="h-4 ">
            <Check size={8} />
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setValue("");
              setCreating(false);
            }}
            className="h-4 border-black border-1"
          >
            <X size={8} />
          </Button>
        </div>
      )}
    </div>
  );
}