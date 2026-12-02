<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-brand">
        <span class="brand-mark" aria-hidden="true">P</span>
        <div class="brand-copy">
          <strong>PROA</strong>
          <span>Sistema de Tutorías</span>
        </div>
      </div>

      <h1>Iniciar sesión</h1>

      <p class="subtitle">
        Ingresá con tu cuenta institucional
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
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: clamp(16px, 4vh, 36px) clamp(14px, 4vw, 32px);
  background:
    radial-gradient(ellipse at 15% 15%, rgba(129, 140, 248, 0.23), transparent 32%),
    radial-gradient(ellipse at 85% 85%, rgba(56, 189, 248, 0.19), transparent 30%),
    linear-gradient(145deg, #f8fafc 5%, #eef2ff 55%, #f5faff);
}

.login-box {
  width: 100%;
  max-width: 440px;
  background: white;
  padding: clamp(26px, 4vw, 42px);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 22px;
  box-shadow: 0 24px 70px rgba(30, 41, 59, 0.13);
}

.login-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  margin-bottom: 30px;
}

.brand-mark {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, #4f46e5, #818cf8);
  color: white;
  font-size: 21px;
  font-weight: 800;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.23);
}

.brand-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
  color: #172033;
  line-height: 1.3;
}

.brand-copy strong {
  font-size: 14px;
  letter-spacing: 0.1em;
}

.brand-copy span {
  color: #64748b;
  font-size: 12px;
}

h1 {
  text-align: center;
  margin: 0 0 8px;
  color: #172033;
  font-size: 30px;
  letter-spacing: -0.04em;
}

.subtitle {
  text-align: center;
  color: #64748b;
  margin: 0 0 28px;
  font-size: 14px;
}

.input-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 19px;
}

.input-group label {
  margin-bottom: 7px;
  font-size: 14px;
  font-weight: 650;
  color: #334155;
}

.input-group input,
.input-group select {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid #dbe2ed;
  border-radius: 10px;
  font-size: 15px;
  background: white;
  color: #172033;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.input-group input:focus,
.input-group select:focus {
  border-color: #6366f1;
  outline: none;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.13);
}

button[type="submit"] {
  width: 100%;
  margin-top: 3px;
  padding: 14px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #4f46e5, #6366f1);
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.2);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

button[type="submit"]:hover {
  transform: translateY(-1px);
  box-shadow: 0 11px 22px rgba(79, 70, 229, 0.28);
}

button[type="submit"]:focus-visible,
.forgot-button:focus-visible,
.link-button:focus-visible {
  outline: 3px solid rgba(99, 102, 241, 0.35);
  outline-offset: 3px;
}

/* Recuperar contraseña */

.forgot-button {
  display: block;
  margin: 18px auto 0;
  border: none;
  background: none;
  color: #5146d8;
  cursor: pointer;
  font-size: 14px;
}

.forgot-button:hover {
  text-decoration: underline;
}

/* Registro */

.register-text {
  text-align: center;
  margin: 24px 0 0;
  padding-top: 20px;
  border-top: 1px solid #eef0f5;
  color: #64748b;
}

.link-button {
  border: none;
  background: none;
  color: #5146d8;
  font-weight: bold;
  cursor: pointer;
  font-size: inherit;
}

.link-button:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-box {
    border-radius: 18px;
  }

  h1 {
    font-size: 27px;
  }
}
</style>
