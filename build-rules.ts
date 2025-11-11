import fs from 'fs-extra';
import inquirer from 'inquirer';
import path from 'path';

function toKebabCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .toLowerCase()
    .replace(/^-+|-+$/g, '');
}

async function discoverRules(): Promise<string[]> {
  const rulesDir = path.join(process.cwd(), 'rules');
  if (!await fs.pathExists(rulesDir)) {
    throw new Error('Rules directory not found');
  }
  const entries = await fs.readdir(rulesDir, { withFileTypes: true });
  return entries.filter(dirent => dirent.isDirectory()).map(dirent => dirent.name);
}

async function promptSetName(): Promise<string> {
  const { name } = await inquirer.prompt<{ name: string }>([
    {
      type: 'input',
      name: 'name',
      message: 'Please enter the name for your rule set:',
    },
  ]);
  return toKebabCase(name);
}

async function promptRuleSelection(rules: string[]): Promise<string[]> {
  const { selected } = await inquirer.prompt<{ selected: string[] }>([
    {
      type: 'checkbox',
      name: 'selected',
      message: 'Select the rules to include:',
      choices: rules,
    },
  ]);
  return selected;
}

async function copyRules(selected: string[], setName: string): Promise<void> {
  const outputDir = path.join(process.cwd(), 'output', setName);
  await fs.ensureDir(outputDir);
  for (const rule of selected) {
    const src = path.join(process.cwd(), 'rules', rule);
    const dest = path.join(outputDir, rule);
    await fs.copy(src, dest);
  }
}

async function generateIndex(selected: string[], setName: string): Promise<void> {
  const outputDir = path.join(process.cwd(), 'output', setName);
  const indexPath = path.join(outputDir, 'index.md');
  let content = '# Rule Set: ' + setName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) + '\n\n';
  for (const rule of selected) {
    const ruleIndexPath = path.join(outputDir, rule, 'index.md');
    if (await fs.pathExists(ruleIndexPath)) {
      const ruleContent = await fs.readFile(ruleIndexPath, 'utf-8');
      const lines = ruleContent.split('\n');
      let title = '';
      let description = '';
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('# ')) {
          title = line.substring(2);
          // Next non-empty line is description
          for (let j = i + 1; j < lines.length; j++) {
            const descLine = lines[j].trim();
            if (descLine && !descLine.startsWith('#')) {
              description = descLine;
              break;
            }
          }
          break;
        }
      }
      if (title) {
        content += `- [${title}](./${rule}/index.md) - ${description}\n`;
      } else {
        console.warn(`Warning: Could not extract title from ${rule}/index.md`);
      }
    } else {
      console.warn(`Warning: index.md not found for rule ${rule}`);
    }
  }
  await fs.writeFile(indexPath, content);
}

async function main() {
  try {
    const rules = await discoverRules();
    const setName = await promptSetName();
    const selected = await promptRuleSelection(rules);
    if (selected.length === 0) {
      console.log('No rules selected. Exiting.');
      return;
    }
    await copyRules(selected, setName);
    await generateIndex(selected, setName);
    console.log(`Rule set '${setName}' created successfully in ./output/${setName}/`);
  } catch (error) {
    console.error('Error:', (error as Error).message);
    process.exit(1);
  }
}

main();