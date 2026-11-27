// Sustituto del macro actionFields de @hatch/space-sdk para el
// standalone. En Muse ese macro inyectaba en cada input los límites
// (maxLength, min, max, required) leídos del esquema Zod del servidor.
// Fuera de Muse no hay macro: este shim devuelve un objeto vacío
// para cualquier campo, y los límites siguen aplicándose donde
// siempre importaron — en el servidor (server/src/actions.ts valida
// cada acción con los mismos Zod) y en los atributos que la propia
// página ya trae escritos. Ningún límite de validación se pierde:
// el servidor rechaza lo que se pase, con el mismo mensaje.
export function actionFields<_Actions>(): Record<
  string,
  Record<string, Record<string, never>>
> {
  const leaf = {};
  return new Proxy(
    {},
    {
      get() {
        return new Proxy(
          {},
          {
            get() {
              return leaf;
            },
          },
        );
      },
    },
  ) as Record<string, Record<string, Record<string, never>>>;
}
