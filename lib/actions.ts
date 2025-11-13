"use server";

import { z } from "zod";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const createNoteSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  idTags: z.array(z.number()).optional(),
});

export type NotePayload = z.infer<typeof createNoteSchema>;

export type State = {
  errors?: {
    title?: string[];
    content?: string[];
  };
  message?: string;
};

export async function createNote(payload: NotePayload): Promise<State> {
  const validatedFields = createNoteSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  await prisma.note.create({
    data: {
      title: validatedFields.data.title,
      content: validatedFields.data.content,
      tags: {
        connect: validatedFields.data.idTags?.map((id) => ({ id })) || [],
      },
    },
  });

  return {
    message: "Note created successfully",
  };
}

export async function getNotes(selectedTagIds: number[] = []) {
  const notes = await prisma.note.findMany({
    where: {
      tags:
        selectedTagIds.length > 0
          ? {
              some: {
                id: {
                  in: selectedTagIds,
                },
              },
            }
          : undefined,
    },
    orderBy: {
      createdAt: "desc",
    },
    include: {
      tags: true,
    },
  });
  return notes;
}

export async function getTags() {
  const tags = await prisma.tag.findMany({
    orderBy: {
      name: "asc",
    },
  });
  return tags;
}

export async function createTag(name: string) {
  const tag = await prisma.tag.create({
    data: {
      name,
    },
  });
  return tag;
}
