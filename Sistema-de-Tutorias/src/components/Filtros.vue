<template>
  <div class="app">

    <!-- BARRA SUPERIOR -->
    <header class="topbar">

      <div class="top-left">
        <button
          class="icon-button"
          type="button"
          aria-label="Mostrar menú"
          @click="alternarSidebar"
        >
          ☰
        </button>

        <button
          class="icon-button"
          type="button"
          aria-label="Ir al inicio del profesor"
          @click="irInicio"
        >
          🏠
        </button>
      </div>

      <div class="top-title">
        Sistema de Tutorías
      </div>

      <div class="perfil">

        <button
          class="user"
          type="button"
          aria-label="Abrir perfil"
          @click="mostrarPerfil = !mostrarPerfil"
        >
          <img
            v-if="perfil.foto"
            :src="perfil.foto"
            alt="Foto de perfil"
          />
          <span v-else>
            {{ inicialesPerfil }}
          </span>
        </button>

        <div
          v-if="mostrarPerfil"
          class="perfil-menu"
        >
          <div class="perfil-resumen">
            <div class="mini-avatar">
              <img
                v-if="perfil.foto"
                :src="perfil.foto"
                alt="Foto de perfil"
              />
              <span v-else>
                {{ inicialesPerfil }}
              </span>
            </div>

            <div>
              <strong>{{ nombreCompleto }}</strong>
              <small>{{ perfil.email || 'Profesor' }}</small>
            </div>
          </div>

          <button
            type="button"
            class="perfil-opcion"
            @click="abrirEditorPerfil"
          >
            👤 Mi perfil
          </button>

          <button
            type="button"
            class="cerrar-sesion"
            @click="cerrarSesion"
          >
            ↪ Cerrar sesión
          </button>
        </div>

      </div>

    </header>


    <div class="layout">

      <!-- MENÚ LATERAL -->
      <aside class="sidebar" :class="{ oculto: !mostrarSidebar }">

        <div class="filtro">

          <label>Curso</label>

          <select v-model="cursoSeleccionado">

            <option value="todos">
              Todos
            </option>

            <option value="1° año">
              1° Año 
            </option>

            <option value="2° año">
              2° Año 
            </option>

            <option value="3° año">
              3° Año 
            </option>

            <option value="4° año">
              4° Año 
            </option>

          </select>

        </div>


        <div class="filtro">

          <label>Materia</label>

          <select v-model="materiaSeleccionada">

            <option value="todas">
              Todas
            </option>

            <option value="matematica">
              Matemática
            </option>

            <option value="lengua">
              Lengua
            </option>

            <option value="ingles">
              Inglés
            </option>

            <option value="programacion">
              Programación
            </option>

            <option value="geografia">
              Geografía
            </option>

            <option value="historia">
              Historia
            </option>

          </select>

        </div>


        <!-- NAVEGACIÓN -->
        <nav class="navegacion">

          <button
            :class="{ activo: vista === 'calendario' }"
            @click="vista = 'calendario'"
          >
            📅 Calendario
          </button>

          <button
            :class="{ activo: vista === 'estudiantes' }"
            @click="vista = 'estudiantes'"
          >
            👥 Estudiantes
          </button>

        </nav>


        <!-- REFERENCIA DE COLORES -->
        <div class="referencia">

          <div>
            <span class="color naranja"></span>
            Muchas personas citadas
          </div>

          <div>
            <span class="color azul"></span>
            Pocas personas citadas
          </div>

          <div>
            <span class="color verde"></span>
            No hay personas citadas
          </div>

        </div>

      </aside>


      <!-- CONTENIDO PRINCIPAL -->
      <main class="contenido">

        <!-- CALENDARIO -->
        <section
          v-if="vista === 'calendario'"
          class="calendario"
        >

          <h1>MARZO</h1>

          <div class="tabla-calendario">

            <div class="cabecera-calendario"></div>

            <div
              v-for="dia in dias"
              :key="dia"
              class="cabecera-calendario"
            >
              {{ dia }}
            </div>


            <template
              v-for="semana in semanas"
              :key="semana"
            >

              <div class="semana">
                Semana {{ semana }}
              </div>

              <div
                v-for="dia in dias"
                :key="dia"
                class="celda"
                :class="colorCelda(semana, dia)"
              >
              </div>

            </template>

          </div>

          <div class="estado-tutorias">
            <div class="estado-tutorias-cabecera">
              <div>
                <h3>Tutorías guardadas</h3>
                <p v-if="cargandoTutorias">Cargando tutorías...</p>
                <p v-else-if="errorTutorias" class="error-tutorias">{{ errorTutorias }}</p>
                <p v-else>{{ tutoriasFiltradas.length }} tutoría(s) encontradas · origen: {{ origenTutorias }}</p>
              </div>

              <button
                type="button"
                class="boton-recargar"
                :disabled="cargandoTutorias"
                @click="cargarTutorias"
              >
                ↻ Recargar
              </button>
            </div>

            <div v-if="!cargandoTutorias && !errorTutorias && tutoriasFiltradas.length" class="tutorias-lista">
              <article v-for="tutoria in tutoriasFiltradas" :key="tutoria.id" class="tutoria-item">
                <div class="tutoria-dia">
                  <strong>{{ tutoria.dia }}</strong>
                  <small>{{ tutoria.horario }}</small>
                </div>
                <div>
                  <strong>{{ tutoria.materia }}</strong>
                  <span>{{ tutoria.estudiante }} · {{ tutoria.curso }}</span>
                </div>
              </article>
            </div>

            <p v-else-if="!cargandoTutorias && !errorTutorias" class="sin-tutorias">
              Todavía no hay tutorías guardadas con esos filtros.
            </p>
          </div>

        </section>


        <!-- ESTUDIANTES -->
        <section class="zona-estudiantes">

          <div class="titulo-seccion">

            <div>
              <h2>Estudiantes</h2>

              <p>
                {{ estudiantesFiltrados.length }}
                estudiantes encontrados
              </p>
            </div>

            <button
              class="boton-tutoria"
              @click="mostrarEnviar = true"
            >
              ✉ Enviar Tutoría
            </button>

          </div>

  
          <ListasDeEstudiantes
            v-if="vista === 'estudiantes' || vista === 'calendario'"
            :curso="cursoSeleccionado"
            :materia="materiaSeleccionada"
            :estudiantes="estudiantesFiltrados"
          />

        </section>

      </main>

    </div>


    <!-- PANEL DE ENVÍO -->
    <div
      v-if="mostrarEnviar"
      class="fondo-modal"
      @click.self="mostrarEnviar = false"
    >

      <div class="modal">

        <button
          class="cerrar"
          @click="mostrarEnviar = false"
        >
          ✕
        </button>

        <EnviarTutoria
          :estudiantes="estudiantesFiltrados"
          @guardar="guardarTutoria"
        />

      </div>

    </div>

    <!-- PERFIL DEL PROFESOR -->
    <div
      v-if="mostrarEditorPerfil"
      class="fondo-modal perfil-fondo"
      @click.self="mostrarEditorPerfil = false"
    >
      <div class="modal perfil-modal">

        <button
          class="cerrar"
          type="button"
          aria-label="Cerrar perfil"
          @click="mostrarEditorPerfil = false"
        >
          ✕
        </button>

        <div class="perfil-encabezado">
          <div>
            <span class="etiqueta-perfil">CUENTA DEL PROFESOR</span>
            <h2>Mi perfil</h2>
            <p>Completá tus datos para que los estudiantes te reconozcan.</p>
          </div>
        </div>

        <div class="perfil-contenido">
          <div class="foto-editor">
            <div class="avatar-grande">
              <img
                v-if="perfil.foto"
                :src="perfil.foto"
                alt="Foto de perfil"
              />
              <span v-else>
                {{ inicialesPerfil }}
              </span>
            </div>

            <label
              class="boton-foto"
              for="fotoPerfil"
            >
              📷 Cambiar foto
            </label>

            <input
              id="fotoPerfil"
              class="input-foto"
              type="file"
              accept="image/png, image/jpeg, image/webp"
              @change="seleccionarFoto"
            />

            <small>JPG, PNG o WEBP. Máximo 2 MB.</small>
          </div>

          <div class="perfil-formulario">
            <div class="perfil-fila">
              <div class="perfil-campo">
                <label for="perfilNombre">Nombre</label>
                <input
                  id="perfilNombre"
                  v-model="perfil.nombre"
                  type="text"
                  placeholder="Tu nombre"
                />
              </div>

              <div class="perfil-campo">
                <label for="perfilApellido">Apellido</label>
                <input
                  id="perfilApellido"
                  v-model="perfil.apellido"
                  type="text"
                  placeholder="Tu apellido"
                />
              </div>
            </div>

            <div class="perfil-campo">
              <label for="perfilEmail">Correo institucional</label>
              <input
                id="perfilEmail"
                v-model="perfil.email"
                type="email"
                disabled
              />
            </div>

            <div class="perfil-campo">
              <label for="perfilMateria">Materia que enseñás</label>
              <select
                id="perfilMateria"
                v-model="perfil.materia"
              >
                <option
                  v-for="materia in materiasDisponibles"
                  :key="materia.valor"
                  :value="materia.valor"
                >
                  {{ materia.nombre }}
                </option>
              </select>
            </div>

            <div class="perfil-campo">
              <label for="perfilDescripcion">Sobre vos</label>
              <textarea
                id="perfilDescripcion"
                v-model="perfil.descripcion"
                rows="3"
                maxlength="180"
                placeholder="Contales algo breve a tus estudiantes..."
              ></textarea>
            </div>
          </div>
        </div>

        <div class="perfil-acciones">
          <button
            type="button"
            class="boton-secundario"
            @click="mostrarEditorPerfil = false"
          >
            Cancelar
          </button>

          <button
            type="button"
            class="boton-guardar"
            @click="guardarPerfil"
          >
            Guardar cambios
          </button>
        </div>

      </div>
    </div>

  </div>
</template>


<script>
import ListasDeEstudiantes from "./ListasDeEstudiantes.vue";
import ESTUDIANTES from "../data/estudiantes";
import EnviarTutoria from "./EnviarTutoria.vue";
import { crearTutoria, listarTutorias } from "../services/tutorias";
import { supabaseConfigurado } from "../lib/supabase";
import { cerrarSesion as cerrarSesionSupabase, guardarPerfil as guardarPerfilSupabase, obtenerPerfilActual, subirFotoPerfil } from "../services/auth";

export default {

  name: "Filtros",

  components: {
    ListasDeEstudiantes,
    EnviarTutoria
  },

  data() {
    return {

      cursoSeleccionado: "todos",

      materiaSeleccionada: "todas",

      vista: "calendario",

      mostrarEnviar: false,
      mostrarPerfil: false,
      mostrarEditorPerfil: false,
      mostrarSidebar: true,

      tutorias: [],
      cargandoTutorias: false,
      errorTutorias: "",
      origenTutorias: "local",

      perfil: {
        nombre: "",
        apellido: "",
        email: "",
        materia: "matematica",
        descripcion: "",
        foto: ""
      },

      materiasDisponibles: [
        { valor: "matematica", nombre: "Matemática" },
        { valor: "lengua", nombre: "Lengua" },
        { valor: "ingles", nombre: "Inglés" },
        { valor: "programacion", nombre: "Programación" },
        { valor: "geografia", nombre: "Geografía" },
        { valor: "historia", nombre: "Historia" }
      ],

      dias: [
        "LUN",
        "MAR",
        "MIÉ",
        "JUE",
        "VIE"
      ],

      semanas: [1, 2, 3, 4]

    };
  },

  async created() {
    const usuarioGuardado = JSON.parse(
      localStorage.getItem("usuarioActual") || "null"
    );

    if (usuarioGuardado) {
      this.perfil = {
        ...this.perfil,
        nombre: usuarioGuardado.nombre || "",
        apellido: usuarioGuardado.apellido || "",
        email: usuarioGuardado.email || "",
        materia: usuarioGuardado.materia || "matematica",
        descripcion: usuarioGuardado.descripcion || "",
        foto: usuarioGuardado.foto || ""
      };
    }

    if (supabaseConfigurado) {
      try {
        const perfilSupabase = await obtenerPerfilActual();
        if (perfilSupabase) {
          this.perfil = { ...this.perfil, ...perfilSupabase };
        }
      } catch (error) {
        console.error("No se pudo cargar el perfil:", error);
      }
    }

    await this.cargarTutorias();
  },

  computed: {

    nombreCompleto() {
      const nombre = [this.perfil.nombre, this.perfil.apellido]
        .filter(Boolean)
        .join(" ");

      return nombre || "Profesor";
    },

    inicialesPerfil() {
      const letras = [this.perfil.nombre, this.perfil.apellido]
        .filter(Boolean)
        .map(texto => texto.charAt(0).toUpperCase());

      return letras.join("").slice(0, 2) || "P";
    },

    tutoriasFiltradas() {
      const normalizar = valor =>
        String(valor || "").trim().toLowerCase();

      return this.tutorias.filter(tutoria => {
        const cursoCorrecto =
          this.cursoSeleccionado === "todos" ||
          normalizar(tutoria.curso) === normalizar(this.cursoSeleccionado);

        const materiaCorrecta =
          this.materiaSeleccionada === "todas" ||
          normalizar(tutoria.materia || tutoria.subject) ===
          normalizar(this.materiaSeleccionada);

        return cursoCorrecto && materiaCorrecta;
      });
    },

    estudiantesFiltrados() {

      const estudiantes = ESTUDIANTES;

      return estudiantes.filter(estudiante => {

        const curso =
          this.cursoSeleccionado === "todos" ||
          estudiante.curso === this.cursoSeleccionado;

        const materia =
          this.materiaSeleccionada === "todas" ||
          estudiante.materia === this.materiaSeleccionada;

        return curso && materia;

      });

    }

  },

  methods: {

    alternarSidebar() {
      this.mostrarSidebar = !this.mostrarSidebar;
    },

    irInicio() {
      this.vista = "calendario";
      this.materiaSeleccionada = "todas";
      this.cursoSeleccionado = "todos";
    },

    async cargarTutorias() {
      this.cargandoTutorias = true;
      this.errorTutorias = "";

      try {
        const resultado = await listarTutorias();
        this.tutorias = resultado.data;
        this.origenTutorias = resultado.origen;
        if (resultado.error) {
          throw resultado.error;
        }
      } catch (error) {
        this.errorTutorias =
          "No se pudieron cargar las tutorías. Revisá la conexión.";
        console.error(error);
      } finally {
        this.cargandoTutorias = false;
      }
    },

    async guardarTutoria(tutoria) {
      this.errorTutorias = "";

      const resultado = await crearTutoria(tutoria);

      if (resultado.error) {
        this.errorTutorias = "No se pudo guardar la tutoría.";
        return;
      }

      this.tutorias.push(resultado.data);
      this.origenTutorias = resultado.origen;
      this.mostrarEnviar = false;
      alert("Tutoría guardada correctamente.");
    },

    abrirEditorPerfil() {
      this.mostrarPerfil = false;
      this.mostrarEditorPerfil = true;
    },

    async seleccionarFoto(evento) {
      const archivo = evento.target.files?.[0];

      if (!archivo) {
        return;
      }

      if (archivo.size > 2 * 1024 * 1024) {
        alert("La foto no puede pesar más de 2 MB.");
        evento.target.value = "";
        return;
      }

      try {
        if (supabaseConfigurado) {
          this.perfil.foto = await subirFotoPerfil(archivo);
        } else {
          const lector = new FileReader();
          lector.onload = () => {
            this.perfil.foto = lector.result;
          };
          lector.readAsDataURL(archivo);
        }
      } catch (error) {
        console.error(error);
        alert(error.message || "No se pudo subir la foto.");
        evento.target.value = "";
      }
    },

    async guardarPerfil() {
      const nombre = this.perfil.nombre.trim();
      const apellido = this.perfil.apellido.trim();

      if (!nombre || !apellido) {
        alert("Completá tu nombre y apellido.");
        return;
      }

      const datosPerfil = {
        nombre,
        apellido,
        materia: this.perfil.materia,
        descripcion: this.perfil.descripcion.trim(),
        foto: this.perfil.foto
      };

      try {
        if (supabaseConfigurado) {
          const perfilGuardado = await guardarPerfilSupabase(datosPerfil);
          this.perfil = { ...this.perfil, ...perfilGuardado };
        } else {
          const usuarios = JSON.parse(
            localStorage.getItem("usuariosPROA") || "[]"
          );
          const usuarioActual = JSON.parse(
            localStorage.getItem("usuarioActual") || "null"
          );
          const usuario = usuarios.find(item =>
            (usuarioActual?.id && item.id === usuarioActual.id) ||
            item.email === this.perfil.email
          );

          if (usuario) {
            Object.assign(usuario, datosPerfil);
            localStorage.setItem("usuariosPROA", JSON.stringify(usuarios));
            localStorage.setItem(
              "usuarioActual",
              JSON.stringify({ ...usuarioActual, ...usuario })
            );
          } else if (usuarioActual) {
            localStorage.setItem(
              "usuarioActual",
              JSON.stringify({ ...usuarioActual, ...datosPerfil })
            );
          }

          this.perfil = { ...this.perfil, ...datosPerfil };
        }

        this.mostrarEditorPerfil = false;
        alert("Perfil actualizado correctamente.");
      } catch (error) {
        console.error(error);
        alert(error.message || "No se pudo guardar el perfil.");
      }
    },

    async cerrarSesion() {
      try {
        await cerrarSesionSupabase();
      } catch (error) {
        console.error("No se pudo cerrar la sesión de Supabase:", error);
      }
      localStorage.removeItem("usuarioActual");
      this.$router.push("/login");
    },

    colorCelda(semana, dia) {
      const cantidad = this.tutorias.filter(tutoria =>
        String(tutoria.dia || "").toUpperCase() === dia
      ).length;

      if (cantidad >= 3) {
        return "naranja";
      }

      if (cantidad >= 1) {
        return "azul";
      }

      if (semana === 4 && dia === "MAR") {
        return "verde";
      }

      return "";
    }

  }

};
</script>


<style scoped>

.app {
  min-height: 100vh;
  background: #f5f7fb;
  color: #172033;
}


/* BARRA SUPERIOR */

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  height: 72px;
  background: white;
  border-bottom: 1px solid #e5e9f2;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 30px;
  box-shadow: 0 3px 14px rgba(15, 23, 42, 0.04);
}

.top-left {
  display: flex;
  gap: 12px;
}

.icon-button {
  border: 1px solid #e2e8f0;
  background: #fff;
  color: #475569;

  width: 40px;
  height: 40px;

  border-radius: 10px;

  cursor: pointer;
  font-size: 18px;
  transition: background 0.18s ease, border-color 0.18s ease;
}

.icon-button:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

.top-title {
  color: #172033;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.user {
  border: 2px solid #e0e7ff;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  padding: 0;
  overflow: hidden;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
  font-weight: 700;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
}

.user img,
.mini-avatar img,
.avatar-grande img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.perfil {
  position: relative;
}

.perfil-menu {
  position: absolute;
  top: 48px;
  right: 0;
  min-width: 150px;
  padding: 8px;
  background: white;
  border: 1px solid #e5e9f2;
  border-radius: 12px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.14);
  z-index: 10;
}

.cerrar-sesion {
  width: 100%;
  padding: 10px;
  border: none;
  background: white;
  text-align: left;
  cursor: pointer;
}

.cerrar-sesion:hover {
  background: #e9eff8;
}

.perfil-resumen {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 6px 12px;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 6px;
}

.perfil-resumen strong,
.perfil-resumen small {
  display: block;
}

.perfil-resumen strong {
  color: #1f2937;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.perfil-resumen small {
  margin-top: 3px;
  color: #6b7280;
  font-size: 12px;
}

.mini-avatar {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 50%;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  overflow: hidden;
}

.perfil-opcion,
.cerrar-sesion {
  border-radius: 6px;
}

.perfil-opcion {
  width: 100%;
  padding: 10px;
  border: none;
  background: white;
  text-align: left;
  cursor: pointer;
  color: #27364b;
}

.perfil-opcion:hover {
  background: #eef2ff;
}

/* PERFIL */
.perfil-fondo {
  z-index: 110;
}

.perfil-modal {
  width: 760px;
  max-width: 94%;
  padding: 30px;
}

.perfil-encabezado {
  padding-right: 25px;
  margin-bottom: 24px;
}

.etiqueta-perfil {
  color: #4f46e5;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.perfil-encabezado h2 {
  margin: 7px 0 5px;
  color: #172033;
  font-size: 28px;
}

.perfil-encabezado p {
  margin: 0;
  color: #6b7280;
}

.perfil-contenido {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 28px;
  align-items: start;
}

.foto-editor {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.avatar-grande {
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 38px;
  font-weight: 800;
  overflow: hidden;
  box-shadow: 0 12px 25px rgba(79, 70, 229, 0.25);
}

.boton-foto {
  padding: 9px 13px;
  border-radius: 8px;
  background: #eef2ff;
  color: #4338ca;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.boton-foto:hover {
  background: #e0e7ff;
}

.input-foto {
  display: none;
}

.foto-editor small {
  color: #9ca3af;
  font-size: 11px;
  line-height: 1.4;
}

.perfil-formulario {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.perfil-fila {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.perfil-campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.perfil-campo label {
  color: #374151;
  font-size: 13px;
  font-weight: 700;
}

.perfil-campo input,
.perfil-campo select,
.perfil-campo textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  color: #1f2937;
  font: inherit;
  outline: none;
  resize: vertical;
}

.perfil-campo input:focus,
.perfil-campo select:focus,
.perfil-campo textarea:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}

.perfil-campo input:disabled {
  background: #f3f4f6;
  color: #6b7280;
}

.perfil-acciones {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 26px;
}

.boton-secundario,
.boton-guardar {
  padding: 11px 17px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}

.boton-secundario {
  border: 1px solid #d1d5db;
  background: white;
  color: #4b5563;
}

.boton-guardar {
  border: none;
  background: #4f46e5;
  color: white;
}

.boton-guardar:hover {
  background: #4338ca;
}

/* ESTRUCTURA */

.layout {
  display: flex;
  min-height: calc(100vh - 72px);
}


/* SIDEBAR */

.sidebar {
  width: 264px;
  background: white;
  border-right: 1px solid #e5e9f2;

  padding: 28px 20px;

  flex-shrink: 0;
}

.filtro {
  margin-bottom: 22px;
}

.filtro label {
  display: block;

  color: #475569;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  margin-bottom: 8px;
}

.filtro select {
  width: 100%;

  padding: 11px 12px;

  border: 1px solid #dbe2ed;
  border-radius: 9px;

  background: white;

  color: #334155;
  font-size: 14px;
}

.filtro select:focus {
  border-color: #6366f1;
  outline: 3px solid rgba(99, 102, 241, 0.12);
}


.sidebar.oculto {
  display: none;
}

/* NAVEGACIÓN */

.navegacion {
  margin-top: 30px;

  display: flex;
  flex-direction: column;
  gap: 5px;
}

.navegacion button {
  border: none;

  background: transparent;

  text-align: left;

  padding: 12px 13px;

  color: #475569;
  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  border-radius: 9px;
  transition: background 0.18s ease, color 0.18s ease;
}

.navegacion button:hover,
.navegacion .activo {
  background: #eef2ff;
  color: #4338ca;
}


/* REFERENCIA */

.referencia {
  margin-top: 48px;

  display: flex;
  flex-direction: column;

  gap: 12px;

  color: #64748b;
  font-size: 12px;
}

.referencia div {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color {
  width: 18px;
  height: 18px;

  display: inline-block;

  border: 1px solid rgba(71, 85, 105, 0.12);
  border-radius: 5px;
}

.color.naranja {
  background: #ffd9bd;
}

.color.azul {
  background: #ccd9f5;
}

.color.verde {
  background: #c9e9d0;
}


/* CONTENIDO */

.contenido {
  flex: 1;

  min-width: 0;
  padding: 32px clamp(20px, 3vw, 42px);

  overflow-x: auto;
}


/* CALENDARIO */

.calendario h1 {
  text-align: center;

  color: #172033;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.08em;

  margin: 0 0 22px;
}

.tabla-calendario {
  display: grid;

  grid-template-columns:
    120px repeat(5, minmax(100px, 1fr));

  overflow: hidden;
  border: 1px solid #e1e7f0;
  border-radius: 13px;
  background: white;

  min-width: 700px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
}

.cabecera-calendario,
.semana,
.celda {
  min-height: 58px;

  border-right: 1px solid #edf0f5;
  border-bottom: 1px solid #edf0f5;

  display: flex;
  align-items: center;
  justify-content: center;
}

.cabecera-calendario {
  background: #f8fafc;
  color: #475569;
  font-size: 12px;
  font-weight: 700;
}

.semana {
  background: #fbfcfe;
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
}

.celda.naranja {
  background: #fff1e8;
}

.celda.azul {
  background: #eaf1ff;
}

.celda.verde {
  background: #e8f7ed;
}


/* ESTUDIANTES */

.zona-estudiantes {
  margin-top: 38px;
}

.estado-tutorias {
  margin-top: 24px;
  padding: 22px;
  border: 1px solid #dfe5f0;
  border-radius: 14px;
  background: white;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.035);
}

.estado-tutorias-cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.estado-tutorias h3 {
  margin: 0;
  color: #172033;
  font-size: 18px;
}

.estado-tutorias p {
  margin: 5px 0 0;
  color: #777;
  font-size: 13px;
}

.error-tutorias {
  color: #dc2626 !important;
}

.boton-recargar {
  padding: 8px 12px;
  border: 1px solid #dbe2ed;
  border-radius: 8px;
  background: #fff;
  color: #475569;
  cursor: pointer;
}

.boton-recargar:hover:not(:disabled) {
  background: #f8fafc;
}

.boton-recargar:disabled {
  cursor: wait;
  opacity: .6;
}

.tutorias-lista {
  display: flex;
  flex-direction: column;
  margin-top: 15px;
}

.tutoria-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-top: 1px solid #eef0f5;
}

.tutoria-item > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tutoria-item span {
  color: #777;
  font-size: 12px;
}

.tutoria-dia {
  width: 66px;
  padding: 8px;
  border-radius: 8px;
  background: #eef2ff;
  color: #4338ca;
  text-align: center;
}

.tutoria-dia strong,
.tutoria-dia small {
  display: block;
}

.tutoria-dia small {
  margin-top: 3px;
  font-size: 12px;
}

.sin-tutorias {
  padding: 20px 0 0;
}

.titulo-seccion {
  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 15px;
}

.titulo-seccion h2 {
  margin: 0;

  color: #172033;
  font-size: 25px;
}

.titulo-seccion p {
  margin: 5px 0 0;

  color: #777;
}


/* BOTÓN */

.boton-tutoria {
  padding: 12px 20px;

  border: 0;

  background: #4f46e5;
  color: white;

  border-radius: 9px;

  cursor: pointer;

  font-weight: bold;
  box-shadow: 0 6px 14px rgba(79, 70, 229, 0.18);
  transition: background 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
}

.boton-tutoria:hover {
  background: #4338ca;
  transform: translateY(-1px);
  box-shadow: 0 9px 18px rgba(79, 70, 229, 0.24);
}


/* MODAL */

.fondo-modal {
  position: fixed;

  inset: 0;

  padding: 20px;
  background: rgba(15, 23, 42, 0.52);
  backdrop-filter: blur(4px);

  display: flex;

  align-items: center;

  justify-content: center;

  z-index: 100;
}

.modal {
  position: relative;

  width: min(760px, 100%);
  max-width: 100%;

  max-height: 90vh;
  max-height: 90dvh;

  overflow-y: auto;

  background: white;

  border: 1px solid rgba(226, 232, 240, 0.9);

  border-radius: 18px;

  padding: 24px;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.25);
}

.modal :deep(.enviar) {
  max-width: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

.cerrar {
  position: absolute;

  right: 16px;
  top: 16px;

  width: 34px;
  height: 34px;
  border: 1px solid #e2e8f0;

  border-radius: 9px;
  background: #fff;
  color: #64748b;

  font-size: 20px;

  cursor: pointer;
}

.cerrar:hover {
  background: #f1f5f9;
}


@media (max-width: 650px) {
  .topbar {
    padding: 0 14px;
  }

  .top-title {
    font-size: 15px;
    text-align: center;
  }

  .top-left {
    gap: 7px;
  }

  .icon-button {
    width: 36px;
    height: 36px;
  }

  .layout {
    flex-direction: column;
  }

  .sidebar {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    width: 100%;
    padding: 16px;
    border-right: 0;
    border-bottom: 1px solid #e5e9f2;
  }

  .filtro {
    margin: 0;
  }

  .navegacion {
    grid-column: 1 / -1;
    flex-direction: row;
    margin: 0;
  }

  .navegacion button {
    flex: 1;
  }

  .referencia {
    display: none;
  }

  .contenido {
    padding: 22px 15px;
  }

  .titulo-seccion {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
  }

  .boton-tutoria {
    width: 100%;
  }

  .estado-tutorias {
    padding: 17px;
  }

  .estado-tutorias-cabecera {
    align-items: flex-start;
    flex-direction: column;
  }

  .tutoria-item {
    align-items: flex-start;
  }

  .modal {
    padding: 20px 14px;
    border-radius: 15px;
  }

  .perfil-modal {
    padding: 24px 18px;
  }

  .perfil-contenido {
    grid-template-columns: 1fr;
  }

  .perfil-fila {
    grid-template-columns: 1fr;
  }

  .perfil-acciones {
    flex-direction: column-reverse;
  }

  .boton-secundario,
  .boton-guardar {
    width: 100%;
  }
}

</style>