<template>

  <div class="enviar">

    <div class="titulo">
      <h2>Enviar tutoría</h2>
      <p>Seleccioná un estudiante.</p>
    </div>

    <div
      v-for="estudiante in estudiantes"
      :key="estudiante.id"
      class="estudiante"
      :class="{ seleccionado: seleccionado === estudiante.id }"
      @click="seleccionar(estudiante.id)"
    >

      <div>
        <strong>{{ estudiante.nombre }}</strong>

        <small>
          {{ estudiante.curso }} · {{ estudiante.materia }}
        </small>
      </div>

      <div
        v-if="seleccionado === estudiante.id"
        class="acciones"
      >
        <a
          :href="'mailto:' + estudiante.email"
          @click.stop
        >
          📧 Mail
        </a>

        <a
          :href="'https://wa.me/' + estudiante.whatsapp"
          target="_blank"
          @click.stop
        >
          💬 WhatsApp
        </a>

        <form
          class="agenda-fields"
          @click.stop
          @submit.prevent="guardarTutoria(estudiante)"
        >
          <label>
            Día
            <select v-model="dia">
              <option value="LUN">Lunes</option>
              <option value="MAR">Martes</option>
              <option value="MIÉ">Miércoles</option>
              <option value="JUE">Jueves</option>
              <option value="VIE">Viernes</option>
            </select>
          </label>

          <label>
            Horario
            <input v-model="horario" type="time" />
          </label>

          <p v-if="errorHorario" class="error-horario" role="alert">
            {{ errorHorario }}
          </p>

          <p v-if="errorGuardar" class="error-guardar" role="alert">
            {{ errorGuardar }}
          </p>

          <button
            type="submit"
            class="guardar-tutoria"
            :disabled="guardando"
          >
            {{ guardando ? "Guardando..." : "Guardar tutoría" }}
          </button>
        </form>
      </div>

    </div>

    <p v-if="estudiantes.length === 0" class="vacio">
      No hay estudiantes para el filtro seleccionado.
    </p>

  </div>

</template>

<script>
export default {

  name: "EnviarTutoria",

  props: {

    estudiantes: {
      type: Array,
      default: () => []
    },
    guardando: {
      type: Boolean,
      default: false
    },
    errorGuardar: {
      type: String,
      default: ""
    }

  },

  data() {

    return {
      seleccionado: null,
      dia: "LUN",
      horario: "",
      errorHorario: ""
    }

  },

  watch: {

    estudiantes() {
      this.seleccionado = null;
    }

  },

  emits: ["guardar"],

  methods: {

    seleccionar(id) {
      if (this.seleccionado === id) {
        this.seleccionado = null;
        this.errorHorario = "";
      } else {
        this.seleccionado = id;
        this.dia = "LUN";
        this.horario = "";
        this.errorHorario = "";
      }
    },

    guardarTutoria(estudiante) {
      if (!this.horario) {
        this.errorHorario = "Elegí un horario para la tutoría.";
        return;
      }

      this.errorHorario = "";
      this.$emit("guardar", {
        materia: estudiante.materia,
        curso: estudiante.curso,
        dia: this.dia,
        horario: this.horario,
        estudiante: estudiante.nombre,
        email: estudiante.email,
        whatsapp: estudiante.whatsapp
      });
    }

  }

}
</script>

<style scoped>

.enviar {
  width: 90%;
  max-width: 900px;
  margin: 25px auto;
  background: white;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.titulo {
  padding: 18px 20px;
  border-bottom: 1px solid #ddd;
}

.titulo h2 {
  margin: 0;
}

.titulo p {
  margin-bottom: 0;
  color: #777;
}

.estudiante {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.estudiante:hover {
  background: #f7f7f7;
}

.estudiante.seleccionado {
  background: #f1f1f1;
}

.estudiante strong {
  display: block;
}

.estudiante small {
  color: #777;
}

.acciones {
  display: flex;
  gap: 10px;
}

.acciones a {
  padding: 8px 12px;
  border: 1px solid #bbb;
  border-radius: 5px;
  text-decoration: none;
  color: #222;
  background: white;
}

.agenda-fields {
  display: flex;
  align-items: end;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
  width: 100%;
}

.error-horario {
  width: 100%;
  margin: 0;
  color: #b91c1c;
  font-size: 12px;
}

.error-guardar {
  width: 100%;
  margin: 0;
  padding: 10px 12px;
  border: 1px solid #fecaca;
  border-radius: 8px;
  background: #fef2f2;
  color: #b91c1c;
  font-size: 13px;
}

.agenda-fields label {
  display: flex;
  flex-direction: column;
  gap: 3px;
  color: #666;
  font-size: 11px;
}

.agenda-fields select,
.agenda-fields input {
  padding: 7px;
  border: 1px solid #bbb;
  border-radius: 5px;
  background: white;
}

.guardar-tutoria {
  padding: 8px 12px;
  border: 0;
  border-radius: 5px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

.guardar-tutoria:hover {
  background: #3730a3;
}

.guardar-tutoria:disabled {
  cursor: wait;
  opacity: .7;
}

.vacio {
  padding: 25px;
  text-align: center;
  color: #777;
}

</style>