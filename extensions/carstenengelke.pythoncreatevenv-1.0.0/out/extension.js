"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = require("vscode");
// this method is called when your extension is activated
// your extension is activated the very first time the command is executed
function activate(context) {
    console.log("Create a new clean python virtual environment with a single command");
    // The command has been defined in the package.json file
    // Now provide the implementation of the command with registerCommand
    // The commandId parameter must match the command field in package.json
    let disposable = vscode.commands.registerCommand("pythoncreatevenv.createvenv", () => {
        let paths = vscode.workspace.workspaceFolders;
        if (paths != undefined) {
            let cwd = paths[0].uri.path.substring(1);
            let terminal = vscode.window.activeTerminal;
            if (terminal === undefined) {
                terminal = vscode.window.createTerminal({
                    name: "Powershell",
                });
            }
            terminal === null || terminal === void 0 ? void 0 : terminal.show();
            terminal === null || terminal === void 0 ? void 0 : terminal.sendText("Set-Location -Path " + cwd + "\n" +
                "pip freeze > _requirements.txt\n" +
                "pip uninstall -r _requirements.txt -y\n" +
                "python -m venv .venv\n" +
                "pip install -r _requirements.txt\n" +
                ".venv/Scripts/Activate.ps1\n");
            vscode.window.showInformationMessage("Creating new Python virtual environment and activating it.");
        }
    });
    context.subscriptions.push(disposable);
}
exports.activate = activate;
// this method is called when your extension is deactivated
function deactivate() { }
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map