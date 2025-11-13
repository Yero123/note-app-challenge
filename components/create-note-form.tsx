"use client";

import { useRef, useState } from "react";
import { createNote, getTags, type NotePayload } from "@/lib/actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useQueryClient, useMutation, useQuery } from "@tanstack/react-query";
import TagMultiSelect from "./tag-multi-select";
import TagAddButton from "./tag-add-button";

export function CreateNoteForm() {
  const [selectedValues, setSelectedValues] = useState<number[]>([]);
  const queryClient = useQueryClient();
  const formRef = useRef<HTMLFormElement>(null);
  const { data: tags } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => {
      const tagsFetched = await getTags();
      return tagsFetched;
    },
  });
  const {
    mutate,
    isPending,
    data: state,
  } = useMutation({
    mutationFn: createNote,
    onSuccess: (data) => {
      if (data.message) {
        formRef.current?.reset();
        queryClient.invalidateQueries({ queryKey: ["notes"] });
      }
    },
  });

  const formAction = (formData: FormData) => {
    const payload: NotePayload = {
      title: formData.get("title") as string,
      content: formData.get("content") as string,
      idTags: selectedValues,
    };
    mutate(payload);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a new note</CardTitle>
        <CardDescription>
          Fill out the form below to create a new note.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="flex flex-col gap-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              type="text"
              id="title"
              name="title"
              placeholder="Enter you title"
            />
            {state?.errors?.title && (
              <div className="text-red-500 text-sm mt-1">
                {state.errors.title.map((error) => (
                  <p key={error}>{error}</p>
                ))}
              </div>
            )}
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="content">Content</Label>
            <Textarea
              placeholder="Type your message here."
              id="content"
              name="content"
            />
            {state?.errors?.content && (
              <div className="text-red-500 text-sm mt-1">
                {state.errors.content.map((error) => (
                  <p key={error}>{error}</p>
                ))}
              </div>
            )}
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="content">Tags</Label>
            <div className="flex gap-2">
              <TagMultiSelect
                tags={
                  tags?.map((tag) => ({ id: tag.id, name: tag.name })) ?? []
                }
                onChange={setSelectedValues}
                currentTags={selectedValues}
              />
              <TagAddButton
                onCreated={async () => {
                  const updatedTags = await getTags();
                  queryClient.setQueryData(["tags"], updatedTags);
                }}
              />
            </div>
          </div>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Creating note..." : "Create Note"}
          </Button>
          {state?.message ? (
            <p className="text-green-500 text-sm mt-1">{state.message}</p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
