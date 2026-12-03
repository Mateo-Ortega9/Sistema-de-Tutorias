<template>
  <div class="login-container">
    <div class="login-box">

      <h1>Iniciar sesión</h1>

      <p class="subtitle">
        Sistema de Tutorías PROA
      </p>

      <!-- Tipo de usuario -->
      <div class="input-group">
        <label for="rol">
          Tipo de usuario
        </label>

        <select
          id="rol"
          v-model="formulario.rol"
          required
        >
          <option value="" disabled>
            Seleccioná una opción
          </option>

          <option value="profesor">
            Profesor
          </option>

          <option value="administracion">
            Administración
          </option>
        </select>
      </div>

      <!-- Formulario -->
      <form @submit.prevent="iniciarSesion">

        <!-- Correo -->
        <div class="input-group">
          <label for="email">
            Correo institucional
          </label>

          <input
            id="email"
            v-model="formulario.email"
            type="email"
            placeholder="ejemplo@escuelasproa.edu.ar"
            required
          />
        </div>

        <!-- Contraseña -->
        <div class="input-group">
          <label for="password">
            Contraseña
          </label>

          <input
            id="password"
            v-model="formulario.password"
            type="password"
            placeholder="Ingresá tu contraseña"
            required
          />
        </div>

        <!-- Botón iniciar sesión -->
        <button type="submit">
          Iniciar sesión
        </button>

      </form>

      <!-- Recuperar contraseña -->
      <button
        type="button"
        class="forgot-button"
        @click="irRecuperar"
      >
        ¿Olvidaste tu contraseña?
      </button>

      <!-- Registro -->
      <p class="register-text">
        ¿No tenés una cuenta?

        <button
          type="button"
          class="link-button"
          @click="irAlRegistro"
        >
          Registrate
        </button>
      </p>

    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { supabaseConfigurado } from "../lib/supabase";
import { iniciarSesion as iniciarSesionSupabase } from "../services/auth";

const router = useRouter();

const formulario = reactive({
  rol: "",
  email: "",
  password: ""
});

const iniciarSesion = async () => {
  if (!formulario.rol) {
    alert("Seleccioná si sos Profesor o Administración.");
    return;
  }

  const email = formulario.email.trim().toLowerCase();

  if (!email.endsWith("@escuelasproa.edu.ar")) {
    alert("Debés utilizar un correo institucional de Escuelas PROA.");
    return;
  }

  try {
    if (supabaseConfigurado) {
      const resultado = await iniciarSesionSupabase({
        email,
        password: formulario.password,
        rol: formulario.rol
      });

      const usuario = {
        id: resultado.user.id,
        nombre: resultado.perfil?.nombre || "",
        apellido: resultado.perfil?.apellido || "",
        email: resultado.user.email,
        rol: resultado.perfil?.rol || formulario.rol
      };

      localStorage.setItem("usuarioActual", JSON.stringify(usuario));
    } else {
      const usuarios = JSON.parse(localStorage.getItem("usuariosPROA") || "[]");
      const usuario = usuarios.find(item => {
        const rol = String(item.rol || item.tipo || "").trim().toLowerCase();
        return String(item.email || "").trim().toLowerCase() === email &&
          item.password === formulario.password &&
          (rol === "administrador" ? "administracion" : rol) === formulario.rol;
      });

      if (!usuario) {
        throw new Error("Correo, contraseña o tipo de usuario incorrectos.");
      }

      localStorage.setItem("usuarioActual", JSON.stringify(usuario));
    }

    alert("¡Inicio de sesión correcto!");

    router.push(formulario.rol === "profesor" ? "/filtros" : "/admin");
  } catch (error) {
    console.error(error);
    alert(error.message || "No se pudo iniciar sesión.");
  }
};

const irAlRegistro = () => router.push("/register");
const irRecuperar = () => router.push("/recuperar");

</script>

<style scoped>
.login-container {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 32px 20px;
  background:
    radial-gradient(ellipse at 12% 10%, rgba(129, 140, 248, .18), transparent 38%),
    radial-gradient(ellipse at 90% 92%, rgba(56, 189, 248, .14), transparent 36%),
    #f4f6fb;
}

.login-box {
  width: 100%;
  max-width: 440px;
  padding: 42px;
  border: 1px solid rgba(226, 232, 240, .9);
  border-radius: 22px;
  background: rgba(255, 255, 255, .96);
  box-shadow: 0 24px 70px rgba(30, 41, 81, .14);
}

h1 {
  text-align: center;
  margin: 0 0 6px;
  color: #172033;
  font-size: clamp(28px, 5vw, 34px);
  font-weight: 800;
  letter-spacing: -.04em;
}

.subtitle {
  text-align: center;
  color: #68738a;
  margin: 0 0 30px;
  font-size: 15px;
}

.input-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

.input-group label {
  margin-bottom: 8px;
  color: #34415b;
  font-size: 13px;
  font-weight: 700;
}

.input-group input,
.input-group select {
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  border: 1px solid #dce2ed;
  border-radius: 10px;
  color: #172033;
  font-size: 15px;
  outline: none;
  background: white;
  transition: border-color .2s, box-shadow .2s;
}

.input-group input:focus,
.input-group select:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, .13);
}

.input-group input::placeholder {
  color: #98a2b3;
}

button[type="submit"] {
  width: 100%;
  min-height: 50px;
  margin-top: 4px;
  border: none;
  border-radius: 11px;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: white;
  font-size: 16px;
  font-weight: 750;
  cursor: pointer;
  box-shadow: 0 9px 18px rgba(79, 70, 229, .2);
  transition: transform .2s, box-shadow .2s, background .2s;
}

button[type="submit"]:hover {
  background: linear-gradient(135deg, #5558e8, #4338ca);
  box-shadow: 0 12px 22px rgba(79, 70, 229, .27);
  transform: translateY(-1px);
}

button:focus-visible {
  outline: 3px solid rgba(99, 102, 241, .35);
  outline-offset: 3px;
}

/* Recuperar contraseña */

.forgot-button {
  display: block;
  margin: 20px auto 0;
  border: none;
  background: none;
  color: #5146ce;
  cursor: pointer;
  font-size: 14px;
  font-weight: 650;
}

.forgot-button:hover {
  text-decoration: underline;
}

/* Registro */

.register-text {
  text-align: center;
  margin: 24px 0 0;
  padding-top: 20px;
  border-top: 1px solid #edf0f5;
  color: #68738a;
}

.link-button {
  border: none;
  background: none;
  color: #5146ce;
  font-weight: 750;
  cursor: pointer;
  font-size: inherit;
}

.link-button:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-container {
    padding: 20px 14px;
  }

  .login-box {
    padding: 32px 24px;
    border-radius: 18px;
  }
}
</style>
