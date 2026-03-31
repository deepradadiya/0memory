# AI Rule Guard VS Code Extension

A VS Code extension that monitors file changes and shows notifications when predefined rules are violated.

## Features

- **Rule Storage**: Store rules in `.ai-rules.json` in workspace root
- **File Watcher**: Monitors file save events
- **Rule Engine**: Checks for rule violations on file save
- **Notifications**: Shows warning messages when rules are violated

## Supported Rules

### no-db-insert
Detects SQL keywords like `INSERT INTO`, `UPDATE`, `DELETE FROM` and shows a warning.

### protect-file
Prevents modification of specific files by pattern matching (e.g., `routes.ts`).

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Compile the extension**:
   ```bash
   npm run compile
   ```

3. **Run the extension**:
   - Press `F5` in VS Code to open a new Extension Development Host window
   - Or use the command palette: `Developer: Reload Window`

4. **Configure rules**:
   Create a `.ai-rules.json` file in your workspace root:
   ```json
   {
     "rules": [
       {
         "type": "no-db-insert",
         "enabled": true
       },
       {
         "type": "protect-file",
         "pattern": "routes.ts",
         "enabled": true
       }
     ]
   }
   ```

## Usage

1. Open a workspace in VS Code
2. Create or modify the `.ai-rules.json` file with your desired rules
3. Save any file in the workspace
4. If a rule is violated, you'll see a warning notification

## Development

- **Watch mode**: `npm run watch` - automatically recompiles on changes
- **Debug**: Press `F5` to launch extension in debug mode

## Example Rule Violations

- Saving a file with `INSERT INTO users` will trigger the no-db-insert rule
- Saving a file named `routes.ts` will trigger the protect-file rule

## Notes

- This is an MVP version that only shows notifications
- Rules are checked on file save events only
- No changes are blocked or reverted - only notifications are shown