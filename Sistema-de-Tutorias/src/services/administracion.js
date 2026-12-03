import { supabase, supabaseConfigurado } from "../lib/supabase";

export async function listarPerfilesAdmin() {
  if (!supabaseConfigurado) {
    return { data: [], error: null, origen: "local" };
  }

  const { data, error } = await supabase
    .from("perfiles")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    data: data || [],
    error,
    origen: "supabase"
  };
}

export async function listarAgendaAdmin() {
  if (!supabaseConfigurado) {
    return { data: [], error: null, origen: "local" };
  }

  const { data, error } = await supabase
    .from("agenda")
    .select("*")
    .order("fecha", { ascending: true })
    .order("hora", { ascending: true });

  return {
    data: data || [],
    error,
    origen: "supabase"
  };
}

export async function crearEventoAgenda(evento) {
  if (!supabaseConfigurado) {
    return { data: { id: Date.now(), ...evento }, error: null, origen: "local" };
  }

  const { data: usuarioActual } = await supabase.auth.getUser();
  const payload = {
    ...evento,
    creador_id: usuarioActual.user?.id || null
  };

  const { data, error } = await supabase
    .from("agenda")
    .insert(payload)
    .select()
    .single();

  return { data, error, origen: "supabase" };
}

export async function eliminarEventoAgenda(id) {
  if (!supabaseConfigurado) {
    return { error: null, origen: "local" };
  }

  const { error } = await supabase
    .from("agenda")
    .delete()
    .eq("id", id);

  return { error, origen: "supabase" };
}
