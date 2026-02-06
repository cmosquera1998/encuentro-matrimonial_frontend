# Revisión rápida del código: problemas detectados y tareas propuestas

## 1) Tarea de corrección tipográfica
**Problema detectado:** El componente y carpeta `confim-login-error` parecen tener un error tipográfico (`confim` en vez de `confirm`) y además el símbolo importado se llama `ConfimLoginErrorComponent`.

**Tarea propuesta:** Renombrar carpeta, archivo, clase y referencias de `confim` a `confirm` para mejorar consistencia y buscabilidad del código.

**Impacto esperado:** Mejor mantenibilidad y menor fricción al navegar o buscar componentes de UI.

## 2) Tarea para solucionar un fallo funcional
**Problema detectado:** En `AuthService.login`, cuando `response.code == "401"` se abre un diálogo, pero inmediatamente después se intenta guardar `response.jwt` y `response.usuario.*` en `localStorage` sin validar si esos campos existen.

**Tarea propuesta:** Reestructurar el flujo de `login` para hacer `return` temprano en respuestas de error lógico (`code == "401"`) y solo persistir token/usuario cuando la autenticación sea exitosa.

**Impacto esperado:** Evitar errores en tiempo de ejecución y estados de sesión inconsistentes.

## 3) Tarea para corregir comentario/discrepancia documental
**Problema detectado:** Existe un comentario `// Resto de métodos de la clase AuthService` al final del archivo, pero no hay más métodos debajo; el comentario quedó desactualizado y confunde.

**Tarea propuesta:** Eliminar o actualizar el comentario para que refleje el estado real del archivo.

**Impacto esperado:** Menor deuda técnica documental y mejor legibilidad para nuevos contribuidores.

## 4) Tarea para mejorar una prueba
**Problema detectado:** La prueba e2e `should display message saying app works` valida un texto genérico (`app works!`) típico de plantilla inicial y no representa una regla de negocio real del proyecto.

**Tarea propuesta:** Reemplazar ese caso por pruebas orientadas a flujos reales (por ejemplo: carga de pantalla de login, intento fallido de autenticación y/o redirección al dashboard con credenciales válidas mockeadas).

**Impacto esperado:** Mayor confianza en regresiones reales y mejor valor de la suite e2e.
