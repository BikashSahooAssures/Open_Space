/** Logo presentation is separate from resume claims. Add/remove tiles here. */
export interface Tool {
  id: string;
  name: string;
  category: string;
  color: string;
  url: string;
  status?: 'Learning' | 'Additional tool';
  monochrome?: boolean;
}

export const tools: Tool[] = [
  { id: 'python', name: 'Python', category: 'Programming', color: '#ffd343', url: 'https://www.python.org/' },
  { id: 'selenium', name: 'Selenium', category: 'Browser automation', color: '#43b02a', url: 'https://www.selenium.dev/' },
  { id: 'playwright', name: 'Playwright', category: 'Browser automation', color: '#45ba4b', url: 'https://playwright.dev/' },
  { id: 'postman', name: 'Postman', category: 'API testing', color: '#ff6c37', url: 'https://www.postman.com/' },
  { id: 'pytest', name: 'Pytest', category: 'Test frameworks', color: '#47b5e5', url: 'https://docs.pytest.org/' },
  { id: 'jmeter', name: 'JMeter', category: 'Performance testing', color: '#df6599', url: 'https://jmeter.apache.org/', monochrome: true },
  { id: 'zap', name: 'OWASP ZAP', category: 'Security testing', color: '#459ce3', url: 'https://www.zaproxy.org/', monochrome: true },
  { id: 'vscode', name: 'VS Code', category: 'Development', color: '#23a9f2', url: 'https://code.visualstudio.com/' },
  { id: 'github', name: 'GitHub', category: 'Version control', color: '#b8a4f5', url: 'https://github.com/', monochrome: true },
  { id: 'gitlab', name: 'GitLab', category: 'Collaboration', color: '#fc9b36', url: 'https://about.gitlab.com/' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Data validation', color: '#72a8ce', url: 'https://www.postgresql.org/' },
  { id: 'jira', name: 'Jira', category: 'Defect tracking', color: '#4e94ff', url: 'https://www.atlassian.com/software/jira' },
  { id: 'jenkins', name: 'Jenkins', category: 'CI/CD', color: '#dc7770', url: 'https://www.jenkins.io/', status: 'Additional tool' },
  { id: 'excel', name: 'Excel', category: 'Spreadsheets', color: '#38b881', url: 'https://www.microsoft.com/microsoft-365/excel', status: 'Additional tool', monochrome: true },
  { id: 'chatgpt', name: 'ChatGPT', category: 'AI assistance', color: '#59cbb2', url: 'https://chatgpt.com/', monochrome: true },
  { id: 'codex', name: 'Codex', category: 'AI coding', color: '#a8c3ff', url: 'https://openai.com/codex/', monochrome: true },
  { id: 'claudecode', name: 'Claude Code', category: 'AI coding', color: '#da9472', url: 'https://claude.com/product/claude-code' },
];
