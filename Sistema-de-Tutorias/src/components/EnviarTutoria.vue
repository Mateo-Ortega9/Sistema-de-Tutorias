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
          :href="enlaceGmail(estudiante.email)"
          :aria-label="'Redactar correo en Gmail para ' + estudiante.email"
          target="_blank"
          rel="noopener noreferrer"
          @click.stop
        >
          📧 Abrir Gmail
        </a>

        <a
          :href="'https://wa.me/' + estudiante.whatsapp"
          target="_blank"
          @click.stop
        >
          💬 WhatsApp
        </a>

        <div class="agenda-fields" @click.stop>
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

          <button
            type="button"
            class="guardar-tutoria"
            @click="guardarTutoria(estudiante)"
          >
            Guardar tutoría
          </button>
        </div>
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
    }

  },

  data() {

    return {
      seleccionado: null,
      dia: "LUN",
      horario: ""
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
      } else {
        this.seleccionado = id;
        this.dia = "LUN";
        this.horario = "";
      }
    },

    enlaceGmail(email) {
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email || "")}`;
    },

    guardarTutoria(estudiante) {
      if (!this.horario) {
        alert("Elegí un horario para la tutoría.");
        return;
      }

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
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  background: white;
  border: 1px solid #e1e7f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}

.titulo {
  padding: 22px 24px;
  border-bottom: 1px solid #e9edf4;
  background: linear-gradient(135deg, #fff, #f8faff);
}

.titulo h2 {
  margin: 0;
  color: #172033;
  font-size: 21px;
  letter-spacing: -0.02em;
}

.titulo p {
  margin: 5px 0 0;
  color: #64748b;
  font-size: 14px;
}

.estudiante {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 17px 24px;
  border-bottom: 1px solid #eef1f6;
  cursor: pointer;
  transition: background 0.18s ease;
}

.estudiante:hover {
  background: #f8faff;
}

.estudiante.seleccionado {
  background: #f5f7ff;
}

.estudiante strong {
  display: block;
  color: #1e293b;
}

.estudiante small {
  display: block;
  margin-top: 4px;
  color: #64748b;
}

.acciones {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, max-content));
  align-items: center;
  gap: 10px;
  flex: 1 0 100%;
  padding-left: 12px;
}

.acciones a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 38px;
  padding: 8px 13px;
  border: 1px solid #dbe2ed;
  border-radius: 9px;
  text-decoration: none;
  color: #334155;
  background: white;
  font-size: 13px;
  font-weight: 650;
  transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
}

.acciones a:hover {
  border-color: #c7d2fe;
  background: #eef2ff;
  color: #4338ca;
  transform: translateY(-1px);
}

.agenda-fields {
  display: flex;
  align-items: end;
  flex-wrap: wrap;
  gap: 12px;
  grid-column: 1 / -1;
  margin-top: 4px;
  width: 100%;
  padding: 14px;
  border: 1px solid #e8ecf4;
  border-radius: 11px;
  background: #fbfcfe;
}

.agenda-fields label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  color: #475569;
  font-size: 12px;
  font-weight: 650;
}

.agenda-fields select,
.agenda-fields input {
  min-height: 38px;
  padding: 8px 10px;
  border: 1px solid #dbe2ed;
  border-radius: 8px;
  background: white;
  color: #334155;
  font: inherit;
}

.guardar-tutoria {
  min-height: 38px;
  padding: 9px 14px;
  border: 0;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.18s ease, transform 0.18s ease;
}

.guardar-tutoria:hover {
  background: #4338ca;
  transform: translateY(-1px);
}

.vacio {
  margin: 0;
  padding: 34px 20px;
  text-align: center;
  color: #64748b;
}

@media (max-width: 540px) {
  .titulo {
    padding: 20px;
  }

  .estudiante {
    padding: 16px 18px;
  }

  .acciones {
    padding-left: 0;
  }

  .agenda-fields {
    align-items: stretch;
    flex-direction: column;
  }

  .agenda-fields label,
  .agenda-fields select,
  .agenda-fields input,
  .guardar-tutoria {
    width: 100%;
  }
}

</style>