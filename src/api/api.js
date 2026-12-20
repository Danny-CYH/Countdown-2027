import { supabase } from "../supabase";

// load all memory
export async function fetchMemories({
  page = 0,
  pageSize = 10,
  search = "",
} = {}) {
  const from = page * pageSize;
  const to = from + pageSize - 1;

  let listMemories = supabase
    .from("memories")
    .select("*, memory_comments(count)", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, to);

  // if query data is not empty, perform searching operations
  if (search.trim()) {
    const query = search.trim();

    // search via name and content
    listMemories = listMemories.or(
      `nickname.ilike.%${query}%,content.ilike.%${query}%`,
    );
  }

  // calling the API fetching
  const { data, error, count } = await listMemories;

  if (error) throw error;

  const items = (data || []).map((m) => ({
    ...m,
    comment_count: m.memory_comments?.[0]?.count ?? 0,
  }));

  return { data: items, count: count || 0 };
}

// allow user to randomly choose one of the memory to read
export async function fetchRandomMemory() {
  const { count, error: countError } = await supabase
    .from("memories")
    .select("*", { count: "exact", head: true });

  // theow error if there is no memory available
  if (countError) throw countError;

  // return null if memory data not available
  if (!count) return null;

  // generate random num for randomly select memory
  const randomNum = Math.floor(Math.random() * count);

  // API calls
  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .range(randomNum, randomNum)
    .single();

  // throw error if API calls fails
  if (error) throw error;

  return data;
}

//  subscribe to memories channel for real time update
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

// unsubscribe the channel
export function unsubscribeMemories(channel) {
  supabase.removeChannel(channel);
}

// API calls for creating new memory
export async function createMemory({ nickname, content, image_url }) {
  const payload = { nickname, content };
  if (image_url != null) payload.image_url = image_url;

  const { data, error } = await supabase
    .from("memories")
    .insert(payload)
    .select()
    .single();

  // throw error if operations fails
  if (error) throw error;

  return data;
}

// upload image for creating memory
export async function uploadMemoryImage(file) {
  // rename the file name with the date format
  const fileName = `${Date.now()}-${file.name}`;

  // calling API for storing the image in the storage
  const { error } = await supabase.storage
    .from("memories")
    .upload(fileName, file);

  // throw error if operations fials
  if (error) throw error;

  // retrieve the public url for accessing the image
  const { data } = supabase.storage.from("memories").getPublicUrl(fileName);

  return data.publicUrl;
}

// update likes count of the memory
export async function updateMemoryLikes(id, likes) {
  const { error } = await supabase
    .from("memories")
    .update({ likes })
    .eq("id", id);

  if (error) throw error;
}

// load all the comment from the specific posts
export async function fetchComments(
  memoryId,
  { page = 0, pageSize = 10 } = {},
) {
  const from = page * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from("memory_comments")
    .select("*", { count: "exact" })
    .eq("memory_id", memoryId)
    .order("created_at", { ascending: true })
    .range(from, to);

  // throw error if operations failed
  if (error) throw error;

  return { data: data || [], count: count || 0 };
}

// create new comment on the post
export async function addComment(memoryId, nickname, content) {
  const { data, error } = await supabase
    .from("memory_comments")
    .insert({ memory_id: memoryId, nickname, content })
    .select()
    .single();

  // throw eror if failed
  if (error) throw error;

  return data;
}

export async function submitFeedback({ nickname, content }) {
  const { data, error } = await supabase
    .from("feedbacks")
    .insert({ nickname: nickname || null, content })
    .select()
    .single();
  if (error) throw error;
  return data;
}
