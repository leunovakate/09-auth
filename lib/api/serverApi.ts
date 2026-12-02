import { cookies } from "next/headers";
import api from "./api";
import type { User } from "@/types/user";
import type { Note, NoteTag } from "@/types/note";

export const checkSession = async (cookieHeader?: string): Promise<boolean> => {
  const cookies = cookieHeader ?? (await getCookieHeader());

  const response = await api.get<{ success: boolean }>("/auth/session", {
    headers: {
      Cookie: cookies,
    },
  });

  return response.data.success;
};

export const getMe = async (): Promise<User> => {
  const cookieHeader = await getCookieHeader();

  const response = await api.get<User>("/users/me", {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return response.data;
};

const getCookieHeader = async () => {
  const cookieStore = await cookies();

  return cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");
};

export const fetchNotes = async ({
  page,
  perPage,
  search = "",
  tag,
}: {
  page: number;
  perPage: number;
  search?: string;
  tag?: NoteTag;
}) => {
  const cookieHeader = await getCookieHeader();

  const response = await api.get<{
    notes: Note[];
    totalPages: number;
  }>("/notes", {
    params: {
      page,
      perPage,
      search,
      ...(tag ? { tag } : {}),
    },
    headers: {
      Cookie: cookieHeader,
    },
  });

  return response.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const cookieHeader = await getCookieHeader();

  const response = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return response.data;
};
