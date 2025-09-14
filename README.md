Prerequisites
Node.js
VS Code

Create new Cypress project
1. Create a project folder in the machine as "cypress-assessment"
2. Open the project on VS Code
3. Open new Terminal
4. To initialize new Node.js with default settings, type "npm init -y" in terminal and hit enter -> This will create a package.json file in your project.
5. To install Cypress, type "npm install cypress --save-dev" in terminal and hit enter -> You’ll now see a node_modules folder and package-lock.json.
6. To open the Cypress Test Runner, type "npx cypress open" in terminal and hit enter -> A Cypress GUI (test runner) window will open and the Cypress will create a cypress/ folder with some default example tests.

Create Cypress test file
1. Create a new file "cypress/e2e/eight25.cy.js" 

Run Cypress in the Interactive Test Runner (GUI)
Type "npx cypress open" in terminal and hit enter -> 
        Cypress will open a window → choose E2E Testing → select a browser (e.g., Chrome).
        You’ll see your test file eight25.cy.js → click it.

Run Cypress in Headless Mode (CLI)
To run tests in terminal only (CI/CD style) - By default, it runs headlessly in Electron browser.
Type below command in terminal and hit enter.
        npx cypress run --spec "cypress/e2e/eight25.cy.js"

If you want to use Chrome headless, type below command in terminal and hit enter.'
        npx cypress run --spec "cypress/e2e/eight25.cy.js" --browser chrome



