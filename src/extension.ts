import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	context.subscriptions.push(
		vscode.lm.registerMcpServerDefinitionProvider('hana-cli', {
			provideMcpServerDefinitions(): vscode.McpServerDefinition[] {
				return [
					new vscode.McpStdioServerDefinition(
						'hana-cli',
						'npx',
						['-y', '-p', 'hana-cli', 'hana-cli-mcp']
					),
				];
			},
		})
	);
}

export function deactivate() {}
