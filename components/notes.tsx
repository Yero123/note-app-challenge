"use client";

import { getNotes, getTags } from "@/lib/actions";
import { Note, Tag } from "@prisma/client";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "./ui/badge";
import TagMultiSelect from "./tag-multi-select";
import { useState } from "react";
interface NoteWithTags extends Note {
  tags: Tag[];
}
export default function Notes() {
  const [selectedTagIds, setselectedTagIds] = useState<number[]>([]);
  const { data: notes, isLoading } = useQuery<NoteWithTags[]>({
    queryKey: ["notes", selectedTagIds],
    queryFn: async () => {
      const notes = await getNotes(selectedTagIds);
      return notes;
    },
  });
  const { data: tags } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => {
      const tagsFetched = await getTags();
      return tagsFetched;
    },
  });
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Notes</CardTitle>
        <CardDescription>
          Here are the notes you&apos;ve created.
        </CardDescription>
        <CardContent className="flex ">
          Filters: 
          <TagMultiSelect
            tags={tags?.map((tag) => ({ id: tag.id, name: tag.name })) ?? []}
            currentTags={selectedTagIds}
            onChange={(ids) => setselectedTagIds(ids)}
          />
        </CardContent>
      </CardHeader>
      <CardContent className="grid gap-4">
        {notes?.map((note) => (
          <Card key={note.id}>
            <CardHeader>
              <CardTitle>{note.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{note.content}</p>
              <div className="flex gap-2">
                {note.tags.map((tag) => (
                  <Badge key={tag.id}>{tag.name}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
