import { supabase } from "../supabase";

export async function fetchMemories() {
  const { data, error } = await supabase.from("memories").select("*");
  if (error) throw error;
  return data || [];
}

export function subscribeMemories(onInsert, onUpdate) {
  return supabase
    .channel("memories-live")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "memories" },
      (payload) => onInsert(payload.new),
    )
    .on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "memories" },
      (payload) => onUpdate(payload.new),
    )
    .subscribe();
}

export function unsubscribeMemories(channel) {
  supabase.removeChannel(channel);
}

export async function createMemory({ nickname, content, image_url }) {
  const { data, error } = await supabase
    .from("memories")
    .insert({ nickname, content, image_url })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function uploadMemoryImage(file) {
  const path = `${Date.now()}-${file.name}`;
  const { error } = await supabase.storage.from("memories").upload(path, file);
  if (error) throw error;
  const { data } = supabase.storage.from("memories").getPublicUrl(path);
  return data.publicUrl;
}

export async function fetchAllLikes() {
  const { data, error } = await supabase.from("memories").select("id, likes");
  if (error) throw error;
  return data || [];
}

export async function updateMemoryLikes(id, likes) {
  const { error } = await supabase
    .from("memories")
    .update({ likes })
    .eq("id", id);
  if (error) throw error;
}

export async function fetchComments(memoryId) {
  const { data, error } = await supabase
    .from("memory_comments")
    .select("*")
    .eq("memory_id", memoryId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data || [];
}

export async function addComment(memoryId, nickname, content) {
  const { data, error } = await supabase
    .from("memory_comments")
    .insert({ memory_id: memoryId, nickname, content })
    .select()
    .single();
  if (error) throw error;
  return data;
}