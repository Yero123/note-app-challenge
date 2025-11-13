'use client';
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";

interface TagMultiSelectProps {
  tags?: {
    id: number;
    name: string;
  }[];
  onChange?: (selectedTags: number[]) => void;
  currentTags?: number[];
}
const TagMultiSelect = ({
  tags,
  onChange,
  currentTags,
}: TagMultiSelectProps) => {
  const [selectedValues, setselectedValues] = useState(currentTags || []);
  const handleTagClick = (tagId: number) => {
    let updatedSelectedValues = [...selectedValues];
    if (updatedSelectedValues.includes(tagId)) {
      updatedSelectedValues = updatedSelectedValues.filter(
        (value) => value !== tagId
      );
    } else {
      updatedSelectedValues.push(tagId);
    }
    setselectedValues(updatedSelectedValues);
    if (onChange) {
      onChange(updatedSelectedValues);
    }
  };
  return (
    <div>
      {tags?.map((tag) => (
        <Badge
          key={tag.id}
          onClick={() => handleTagClick(tag.id)}
          variant={selectedValues.includes(tag.id) ? "default" : "secondary"}
          className="pointer"
        >
          {tag.name}
        </Badge>
      ))}
    </div>
  );
};

export default TagMultiSelect;
