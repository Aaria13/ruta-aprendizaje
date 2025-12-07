import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Configuración general
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    languageOptions: {
      globals: globals.browser,
    },
    plugins: {
      react: pluginReact,
    },

    extends: [
      js.configs.recommended,                    // reglas base de JS
      pluginReact.configs.flat.recommended,       // reglas recomendadas de React
    ],

    rules: {
      // --- Reglas importantes para orden y consistencia ---
      "semi": ["error", "always"],                 // obliga punto y coma
      "quotes": ["error", "double"],               // comillas dobles
      "indent": ["error", 2],                      // indentación de 2 espacios
      "no-unused-vars": "warn",                    // alerta si declaras y no usas
      "no-console": "off",                         // permitir console.log

      // Reglas de React
      "react/react-in-jsx-scope": "off",           // en React moderno no hace falta import React
    },
  },
]);
