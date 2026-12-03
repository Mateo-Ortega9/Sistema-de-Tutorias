const API_FERIADOS = "https://api.argentinadatos.com/v1/feriados";

export async function listarFeriados(anio) {
  const respuesta = await fetch(`${API_FERIADOS}/${anio}`);

  if (!respuesta.ok) {
    throw new Error(`No se pudieron cargar los feriados de ${anio}.`);
  }

  const feriados = await respuesta.json();

  if (!Array.isArray(feriados)) {
    throw new Error("La respuesta de feriados no tiene el formato esperado.");
  }

  return feriados;
}
