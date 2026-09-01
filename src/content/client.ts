// ============================================================
// CONFIGURACIÓN POR CLIENTE — lo único que se toca por propuesta
// ============================================================
//
// - id:       slug del cliente, en minúsculas y sin espacios.
//             Aísla la sesión del navegador: al cambiarlo, quien ya
//             había entrado con otra propuesta vuelve a ver la
//             pantalla de contraseña.
// - name:     nombre del proyecto/cliente tal y como debe leerse.
//             (El nombre también aparece escrito en los textos de
//             index.astro — pídele a Claude que lo actualice ahí.)
// - password: la contraseña de acceso que se envía al cliente.
//             Es disuasoria, no criptográfica: viaja en el JavaScript.

export const CLIENT = {
  id: "biubay",
  name: "Biubay",
  password: "LivingBiubay",
} as const;
