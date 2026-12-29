/**
 * Los planes que muestra la página, en pesos y con precio final.
 * OJO: los precios están también en la app de celeria, que es la que cobra. Cambiarlos solo acá hace que la página diga
 * un precio y se cobre otro: avisarle siempre a Lautaro para que cambie los dos a la vez.
 */
export type PlanCode = "basico" | "negocio" | "empresa";

export const PLANS: Record<PlanCode, {
  name: string; price: number | null;
  /** El precio regular, que se muestra tachado arriba del precio */
  regular?: number;
  users: string; who: string; features: string[];
}> = {
  basico: {
    name: "Básico",
    price: 79_900,
    regular: 119_900,
    users: "1 usuario",
    who: "Para talleres chicos y profesionales independientes",
    features: ["Clientes y autos", "Presupuestos por WhatsApp", "Taller por pasos", "Finanzas: ventas, caja y ganancia", "Cobros con Mercado Pago y factura de ARCA"],
  },
  negocio: {
    name: "Negocio",
    price: 149_900,
    regular: 219_900,
    users: "Hasta 5 usuarios",
    who: "Para talleres con empleados y negocios que crecen",
    features: ["Todo lo del Básico", "Turnos online", "Recordatorios de service", "Proveedores y estadísticas"],
  },
  empresa: {
    name: "Empresa",
    price: 229_900,
    regular: 349_900,
    users: "Los que necesites",
    who: "Para operaciones más grandes o varias sucursales",
    features: ["Todo lo del plan Negocio", "Ajustes a medida", "Implementación y capacitación", "Una persona de soporte asignada"],
  },
};
