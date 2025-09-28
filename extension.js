const vscode = require('vscode');

function activate(context) {
    console.log('✅ Extension "copy-file-path-simple" activated!');

    let disposable = vscode.commands.registerCommand('copy-file-path-simple.copy', () => {
        const editor = vscode.window.activeTextEditor;
        
        if (!editor) {
            vscode.window.showErrorMessage('❌ No active editor. Open a file first!');
            console.warn('No active editor');
            return;
        }

        const doc = editor.document;
        if (doc.isUntitled) {
            vscode.window.showErrorMessage('❌ File is not saved. Save it first to get a path.');
            console.warn('File is untitled (unsaved)');
            return;
        }

        const filePath = doc.uri.fsPath;
        if (!filePath) {
            vscode.window.showErrorMessage('❌ Could not get file path.');
            console.error('fsPath is empty:', doc.uri);
            return;
        }

        vscode.env.clipboard.writeText(filePath)
            .then(() => {
                vscode.window.showInformationMessage(`📋 Copied: ${filePath}`);
                console.log('Copied path:', filePath);
            })
            .catch(err => {
                vscode.window.showErrorMessage(`❌ Failed to copy: ${err.message}`);
                console.error('Clipboard error:', err);
            });
    });

    context.subscriptions.push(disposable);
}

exports.activate = activate;
exports.deactivate = () => {};