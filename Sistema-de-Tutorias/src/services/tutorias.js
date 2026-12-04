import { supabase, supabaseConfigurado } from "../lib/supabase";

const STORAGE_KEY = "tutoriasPROA";

const leerLocalmente = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

export async function listarTutorias() {
  if (!supabaseConfigurado) {
    return {
      data: leerLocalmente(),
      error: null,
      origen: "local"
    };
  }

  const { data, error } = await supabase
    .from("tutorias")
    .select("*")
    .order("id", { ascending: true });

  return {
    data: data || [],
    error,
    origen: "supabase"
  };
}

export async function crearTutoria(tutoria) {
  if (!supabaseConfigurado || !supabase) {
    throw new Error(
      "Supabase no está configurado. La tutoría no se guardó."
    );
  }

  const { data: usuarioActual, error: errorUsuario } =
    await supabase.auth.getUser();

  if (errorUsuario) {
    throw errorUsuario;
  }

  const payload = usuarioActual.user
    ? { ...tutoria, creador_id: usuarioActual.user.id }
    : tutoria;

  const { data, error } = await supabase
    .from("tutorias")
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error("Supabase no devolvió la tutoría guardada.");
  }

  return {
    data,
    origen: "supabase"
  };
}
