import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

interface Rule {
  type: string;
  enabled: boolean;
  pattern?: string;
}

interface RulesConfig {
  rules: Rule[];
}

let fileWatcher: vscode.Disposable | undefined;

export function activate(context: vscode.ExtensionContext) {
  console.log('AI Rule Guard extension is now active');

  // Register file save listener
  fileWatcher = vscode.workspace.onDidSaveTextDocument((document) => {
    checkRules(document);
  });

  context.subscriptions.push(fileWatcher);
}

export function deactivate() {
  if (fileWatcher) {
    fileWatcher.dispose();
  }
}

function loadRules(): RulesConfig | null {
  const workspaceFolders = vscode.workspace.workspaceFolders;
  if (!workspaceFolders || workspaceFolders.length === 0) {
    return null;
  }

  const rulesPath = path.join(workspaceFolders[0].uri.fsPath, '.ai-rules.json');
  
  try {
    if (fs.existsSync(rulesPath)) {
      const rulesContent = fs.readFileSync(rulesPath, 'utf8');
      return JSON.parse(rulesContent) as RulesConfig;
    }
  } catch (error) {
    console.error('Error loading rules:', error);
    vscode.window.showErrorMessage('Failed to load .ai-rules.json file');
  }
  
  return null;
}
function checkRules(document: vscode.TextDocument) {
  const rules = loadRules();
  if (!rules) {
    return;
  }

  const fileContent = document.getText();
  const fileName = path.basename(document.fileName);

  for (const rule of rules.rules) {
    if (!rule.enabled) {
      continue;
    }

    switch (rule.type) {
      case 'no-db-insert':
        checkNoDatabaseInsert(fileContent);
        break;
      case 'protect-file':
        checkProtectedFile(fileName, rule.pattern);
        break;
    }
  }
}

function checkNoDatabaseInsert(content: string) {
  const dbKeywords = [
    /INSERT\s+INTO/i,
    /UPDATE\s+\w+\s+SET/i,
    /DELETE\s+FROM/i
  ];

  for (const keyword of dbKeywords) {
    if (keyword.test(content)) {
      notify('🚫 Rule violated: DB insert/update/delete is not allowed');
      return;
    }
  }
}

function checkProtectedFile(fileName: string, pattern?: string) {
  if (!pattern) {
    return;
  }

  // Simple pattern matching - can be enhanced with glob patterns later
  if (fileName === pattern || fileName.includes(pattern)) {
    notify(`🚫 Rule violated: ${fileName} should not be modified`);
  }
}

function notify(message: string) {
  vscode.window.showWarningMessage(message);
}