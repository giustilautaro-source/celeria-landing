/** Junta clases de CSS, salteando las que no van. */
export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
