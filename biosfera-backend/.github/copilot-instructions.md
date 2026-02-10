# Copilot instructions for biosfera-backend

## Project snapshot
- This is a NestJS TypeScript service with a single module/controller/service wired in [src/app.module.ts](src/app.module.ts), [src/app.controller.ts](src/app.controller.ts), and [src/app.service.ts](src/app.service.ts).
- The HTTP entrypoint is [src/main.ts](src/main.ts): `NestFactory.create(AppModule)` then `app.listen(process.env.PORT ?? 3000)`.
- Current app behavior is a single `GET /` route returning `"Hello World!"` via `AppService.getHello()`.

## How to run and test
- Install deps: `npm install`
- Dev server (watch): `npm run start:dev`
- Prod build/run: `npm run build` then `npm run start:prod`
- Unit tests: `npm run test`; E2E tests: `npm run test:e2e` (config in [test/jest-e2e.json](test/jest-e2e.json))

## Conventions and structure to follow
- Nest module wiring lives in [src/app.module.ts](src/app.module.ts); add new controllers/providers there or in feature modules.
- Controllers are decorator-based (`@Controller`, `@Get`) and delegate to injectable services (see [src/app.controller.ts](src/app.controller.ts) and [src/app.service.ts](src/app.service.ts)).
- TypeScript config uses `module` and `moduleResolution` set to `nodenext` (see [tsconfig.json](tsconfig.json)); keep imports compatible with NodeNext resolution.
- Lint/format scripts are available: `npm run lint` and `npm run format` (see [package.json](package.json)).

## External deps and integration points
- Core runtime deps are Nest packages plus `rxjs` (see [package.json](package.json)).
- `@nestjs/mongoose` and `mongoose` are installed but not yet configured in code; confirm before introducing schemas or database modules.

## Examples to mirror
- Basic request flow: controller method calls a service method returning a string response ([src/app.controller.ts](src/app.controller.ts), [src/app.service.ts](src/app.service.ts)).
