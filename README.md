# Microservice Template

A Node.js microservice template with Prettier and ESLint configuration for code quality and consistency.

## Features

- **Prettier**: Automatic code formatting
- **ESLint**: Code linting and quality checks
- **TypeScript Support**: Full TypeScript linting support
- **Git Hooks**: Pre-commit formatting and linting with Husky
- **VS Code Integration**: Optimized settings for development

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Install Git hooks:
   ```bash
   npm run prepare
   ```

### Available Scripts

- `npm run lint` - Run ESLint to check for code quality issues
- `npm run lint:fix` - Run ESLint and automatically fix issues where possible
- `npm run format` - Format all files with Prettier
- `npm run format:check` - Check if all files are properly formatted

### VS Code Setup

1. Install the recommended extensions:
   - Prettier - Code formatter
   - ESLint
   - TypeScript and JavaScript Language Features

2. The workspace is configured to:
   - Format on save
   - Run ESLint fixes on save
   - Use Prettier as the default formatter

### Configuration Files

- `.prettierrc` - Prettier formatting rules
- `.prettierignore` - Files to exclude from formatting
- `.eslintrc.js` - ESLint rules and configuration
- `.eslintignore` - Files to exclude from linting
- `.vscode/settings.json` - VS Code workspace settings
- `.vscode/extensions.json` - Recommended VS Code extensions

### Git Hooks

The project uses Husky and lint-staged to:

- Format and lint files before each commit
- Ensure code quality standards are maintained

### Code Style

The project follows these code style guidelines:

- **Indentation**: 2 spaces
- **Line Length**: 80 characters
- **Quotes**: Single quotes
- **Semicolons**: Required
- **Trailing Commas**: ES5 style
- **Import Order**: Alphabetized with grouping

### Adding New Rules

To customize the linting or formatting rules:

1. **Prettier**: Edit `.prettierrc`
2. **ESLint**: Edit `.eslintrc.js`
3. **VS Code**: Edit `.vscode/settings.json`

### Troubleshooting

If you encounter issues:

1. **Formatting Issues**: Run `npm run format` to fix all files
2. **Linting Issues**: Run `npm run lint:fix` to automatically fix issues
3. **VS Code Issues**: Ensure you have the recommended extensions installed
4. **Git Hook Issues**: Run `npm run prepare` to reinstall hooks

## Contributing

1. Ensure all code passes linting: `npm run lint`
2. Ensure all code is properly formatted: `npm run format:check`
3. Commit your changes (Git hooks will automatically format and lint)

## License

ISC
