# Automação mobile com WebdriverIO / Appium

Projeto de automação para o app **native-demo-app** do WebdriverIO cobrindo login/cadastro, navegação entre telas, formulários, mensagens de erro, gestos e integração com BrowserStack e Allure Report.

## Pré-requisitos
- Node.js 18+ e npm
- Java/JDK e Android SDK (para emulador Android)
- Xcode + simulador iOS (para iOS)
- Appium 2 (o serviço é iniciado via `wdio`)
- Binários do app na pasta `resources/`:
  - `resources/Android-NativeDemoApp-0.4.0.apk`
  - `resources/iOS-NativeDemoApp-0.4.0.app`

## Instalação
```bash
npm install
```

## Estrutura
- `wdio.conf.js`: configuração com capacidades locais (Android/iOS) e BrowserStack.
- `test/pageobjects`: Page Objects para Login, Forms, Swipe e Drag.
- `test/specs`: 10 cenários Mocha/Chai.
- `data/users.json`: massa de dados para login (data-driven).
- `resources/`: coloque aqui os binários do app.

## Execução local
- Emulador Android: `npm run test:android`
- Simulador iOS: `npm run test:ios`

Use variáveis para sobrescrever capacidades (ex.: `ANDROID_DEVICE`, `ANDROID_PLATFORM_VERSION`, `IOS_DEVICE`, `IOS_PLATFORM_VERSION`, `ANDROID_APP`, `IOS_APP`, `APPIUM_PORT`).

## BrowserStack
1. Configure variáveis no CI ou localmente:
   - `BROWSERSTACK_USERNAME`
   - `BROWSERSTACK_ACCESS_KEY`
   - `BS_ANDROID_APP_ID` e `BS_IOS_APP_ID` (retornados pelo upload do app)
   - `BROWSERSTACK_BUILD` (opcional)
2. Execute:
   - Android: `npm run test:bs:android`
   - iOS: `npm run test:bs:ios`

## Relatórios e evidências
- Screenshots automáticos em falhas (hook `afterTest`).
- Allure:
  ```bash
  npm run test:android   # ou outro alvo
  npm run allure:generate
  npm run allure:open
  ```

## CI/CD (GitLab)
- Pipeline definido em `.gitlab-ci.yml` executa `npm ci` e `npm run test:bs:android`.
- Configure as variáveis de BrowserStack no GitLab (Settings > CI/CD > Variables).
- Artifacts: `allure-results` e `allure-report`.

## Notas
- Os seletores usam principalmente accessibility ids do app demo (`~input-email`, `~button-LOGIN`, `~text-input` etc).
- Ajuste capacidades no `wdio.conf.js` se usar dispositivos reais/locais diferentes.
