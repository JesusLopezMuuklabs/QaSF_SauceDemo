# SauceDemo E2E Test Suite

Suite E2E para [saucedemo.com](https://www.saucedemo.com) construida con **Playwright + TypeScript** siguiendo el patrón **Page Object Model (POM)**.

## Requisitos

- Node.js 18+

## Instalación

```bash
npm install
npx playwright install
```

## Ejecución

| Comando | Descripción |
|---|---|
| `npm test` | Ejecuta toda la suite en Chromium, Firefox y WebKit |
| `npm run test:chromium` | Solo Chromium |
| `npm run test:smoke` | Solo tests etiquetados `@smoke` |
| `npm run test:headed` | Con navegador visible |
| `npm run test:debug` | Modo debug con Playwright Inspector |
| `npm run report` | Abre el reporte HTML del último run |
| `npm run typecheck` | Verificación de tipos con TypeScript |

Variables de entorno opcionales: `BASE_URL`, `SAUCE_PASSWORD`.

## Estructura

```
├── playwright.config.ts        # Config: baseURL, testIdAttribute=data-test, reporters, browsers
├── src
│   ├── pages                   # Page Objects
│   │   ├── BasePage.ts         # Clase base: path, goto(), urlPattern, title
│   │   ├── components
│   │   │   └── HeaderComponent.ts   # Menú lateral + carrito (compartido entre páginas)
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── ProductDetailsPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutInformationPage.ts
│   │   ├── CheckoutOverviewPage.ts
│   │   ├── CheckoutCompletePage.ts
│   │   └── utils.ts
│   ├── fixtures
│   │   └── test.ts             # `test` extendido: inyecta page objects y la fixture `loggedIn`
│   └── data                    # Datos de prueba (usuarios, productos, mensajes)
└── tests/e2e
    ├── login.spec.ts           # TC01–TC05
    ├── inventory.spec.ts       # TC06–TC09
    ├── cart.spec.ts            # TC10–TC13
    └── checkout.spec.ts        # TC14–TC15
```

## Buenas prácticas aplicadas

- **POM**: los specs no contienen selectores; toda la interacción pasa por page objects. Los componentes compartidos (header) se modelan como componentes reutilizables.
- **Fixtures de Playwright**: los page objects se inyectan vía `test.extend`, sin `new Page()` en los tests. La fixture `loggedIn` encapsula la precondición de sesión.
- **Selectores estables**: `data-test` (configurado como `testIdAttribute`) y roles accesibles; sin XPath ni selectores CSS frágiles.
- **Assertions web-first** (`toHaveText`, `toHaveURL`, …) con auto-wait; sin `waitForTimeout`.
- **Datos separados del código** (`src/data`), sin valores mágicos en los specs.
- **Tests independientes** y paralelizables (`fullyParallel`), cada uno con contexto de navegador aislado.
- **`test.step`** para estructurar flujos largos en el reporte.
- **Evidencias** en fallos: screenshot, video y trace en reintentos.
- **Tags** (`@smoke`) para ejecutar subconjuntos.

## Casos de prueba

| ID | Módulo | Caso |
|---|---|---|
| TC01 | Login | Login exitoso con `standard_user` muestra el catálogo `@smoke` |
| TC02 | Login | Usuario bloqueado no puede iniciar sesión |
| TC03 | Login | Credenciales inválidas muestran error y marcan los campos |
| TC04 | Login | Usuario y contraseña son obligatorios |
| TC05 | Login | Logout cierra la sesión y protege rutas privadas |
| TC06 | Inventario | Ordenar por precio (menor a mayor) |
| TC07 | Inventario | Ordenar por nombre (Z a A) |
| TC08 | Inventario | Agregar/quitar productos actualiza el badge del carrito |
| TC09 | Inventario | Detalle de producto coincide con el catálogo y permite agregar al carrito |
| TC10 | Carrito | El carrito lista productos con nombres y precios correctos |
| TC11 | Carrito | Eliminar un producto desde el carrito |
| TC12 | Carrito | "Continue Shopping" conserva el contenido del carrito |
| TC13 | Carrito | "Reset App State" vacía el carrito |
| TC14 | Checkout | Compra completa con validación de subtotal, impuesto (8%) y total `@smoke` |
| TC15 | Checkout | Validación de campos obligatorios del formulario y cancelación |
