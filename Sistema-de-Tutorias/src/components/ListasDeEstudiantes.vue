<template>

  <section class="lista">

    <div class="cabecera">

      <div>
        <h3>Lista de estudiantes</h3>

        <p>
          {{ estudiantesFiltrados.length }}
          estudiante(s)
        </p>
      </div>

    </div>


    <div
      v-for="estudiante in estudiantesFiltrados"
      :key="estudiante.id"
      class="estudiante"
    >

      <div class="avatar">
        {{ estudiante.nombre.charAt(0) }}
      </div>


      <div class="datos">

        <strong>
          {{ estudiante.nombre }}
        </strong>

        <span>
          {{ estudiante.curso }}
          ·
          {{ nombreMateria(estudiante.materia) }}
        </span>

      </div>


      <div class="contacto">

        <span>
          ✉ {{ estudiante.email }}
        </span>

        <span>
          📱 {{ estudiante.whatsapp }}
        </span>

      </div>

    </div>


    <div
      v-if="estudiantesFiltrados.length === 0"
      class="sin-resultados"
    >
      No hay estudiantes con esos filtros.

    </div>

  </section>

</template>


<script>
import ESTUDIANTES from "../data/estudiantes";

export default {

  name: "ListasDeEstudiantes",

  props: {

    curso: {
      type: String,
      default: "todos"
    },

    materia: {
      type: String,
      default: "todas"
    },

    estudiantes: {
      type: Array,
      default: () => ESTUDIANTES
    }

  },


  computed: {

    estudiantesFiltrados() {

      return this.estudiantes.filter(estudiante => {

        const cursoCorrecto =
          this.curso === "todos" ||
          estudiante.curso === this.curso;


        const materiaCorrecta =
          this.materia === "todas" ||
          String(estudiante.materia).toLowerCase() ===
          String(this.materia).toLowerCase();


        return cursoCorrecto && materiaCorrecta;

      });

    }

  },


  methods: {

    nombreMateria(materia) {

      const nombres = {

        matematica: "Matemática",

        lengua: "Lengua",

        ingles: "Inglés",

        programacion: "Programación"

      };

      return nombres[String(materia).toLowerCase()] || materia;

    }

  }

};

</script>


<style scoped>

.lista {
  margin-top: 20px;

  background: white;

  border: 1px solid #e1e7f0;

  border-radius: 14px;

  overflow: hidden;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
}

.cabecera {
  padding: 19px 22px;

  border-bottom: 1px solid #edf0f5;
  background: #fff;
}

.cabecera h3 {
  margin: 0;
  color: #172033;
  font-size: 17px;
}

.cabecera p {
  margin: 5px 0 0;

  color: #64748b;

  font-size: 13px;
}


.estudiante {
  display: flex;

  align-items: center;

  gap: 15px;

  padding: 15px 22px;

  border-bottom: 1px solid #f0f2f6;
  transition: background 0.18s ease;
}

.estudiante:last-of-type {
  border-bottom: 0;
}

.estudiante:hover {
  background: #f8faff;
}


.avatar {
  width: 42px;

  height: 42px;

  border-radius: 50%;

  background: #eef2ff;
  color: #4f46e5;

  display: flex;

  justify-content: center;

  align-items: center;

  font-weight: bold;
}


.datos {
  display: flex;

  flex-direction: column;

  gap: 5px;

  min-width: 0;
  flex: 1;
}

.datos span {
  color: #64748b;

  font-size: 13px;
}


.contacto {
  margin-left: auto;

  display: flex;

  flex-direction: column;

  gap: 6px;

  color: #64748b;

  font-size: 12px;
}

.contacto span {
  overflow-wrap: anywhere;
}


.sin-resultados {
  padding: 40px;

  text-align: center;

  color: #64748b;
}

@media (max-width: 650px) {
  .estudiante {
    align-items: flex-start;
    flex-wrap: wrap;
    padding: 15px 18px;
  }

  .contacto {
    flex-basis: calc(100% - 57px);
    margin-left: 57px;
  }
}

</style>