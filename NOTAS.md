# NOTAS DE SHADCN

- Los componentes se instalan manualmente, se pueden descargar o agregarlos manualmente, por ejemplo npx shadcn@latest add accordion

- Los componentes se agregan automaticamente en src\components\ui

- Al usar el componente, no importarlo desde Radix sino de por ejemplo @/components/ui/alert

- Hay exepciones como @radix-ui/react-context-menu

- Los componentes de shadcn se pueden modificar, por ejemplo con las alertas se agregan variantes en src\components\ui\alert.tsx para 
agregar colores como success o destructive
- El sonner se pone en lo mas alto de la aplicacion, es como un toast y en este caso se pone en el layout superior

- Cuando se hable de headless quiere decir que es un componente que no tiene estilos

- El sonner es mas bonito que el toast

- Los tabs son como el equivalente a los steps de primeNg

- TanStack React Table se usa para la parte de las data tables. toda la funcionalidad es directamente ofrecida por esa librería y Shadcn/
ui lo que ofrece es una forma de instalarla, usarla y configurarla fácilmente.

- Con el form se usa:

    - Zod es para validaciones

    - Inputs

    - Emails

    - Radios

    - Date pickers

    - Switches

    - React Hook Form

    - Validaciones

- Shadcn es agnostico y puede usarse con cualquier herramienta de desarrollo

- En este ejercicio hay componentes que no son de shadcn y toca hacer una configuracion adicional para que haga efecto con ayuda de Tailwind asignando clases tipo "dark:nombreClase" en cada componente que lo requiera
