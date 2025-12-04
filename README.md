# Wistia Zapier Integration

A Zapier integration app that connects Wistia (video hosting platform) with other applications through Zapier's automation platform. This TypeScript-based integration enables users to automate media management workflows by triggering actions based on new media and creating media in Wistia.

## Features

- **Authentication**: Custom authentication using Wistia API tokens
- **Triggers**: 
  - New Media - Polls for new media items in Wistia with filtering options (hashed ID, project ID, sort direction)
- **Actions**:
  - Create Media - Uploads new media to Wistia from a URL with optional name and description

## Project Structure

```
src/
  ├── authentication.ts    # OAuth2 authentication configuration
  ├── index.ts             # Main app definition
  ├── middlewares.ts       # Request/response middleware
  ├── triggers/
  │   └── media.ts         # Media polling trigger
  └── creates/
      └── media.ts         # Media creation action
```

## Getting Started

### Prerequisites

- Node.js
- npm or yarn
- Zapier CLI (for development and deployment)

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Build the project
npm run build

# Run tests
npm test

# Clean build artifacts
npm run clean
```

### Deployment

```bash
# Register the integration on Zapier (if new)
zapier register "Wistia Integration"

# Or link to an existing integration
zapier link

# Push to Zapier
zapier push
```

## Configuration

The integration requires a Wistia API token for authentication. Users can obtain their API token from:
- Wistia Account Settings > API Access

## Technologies

- TypeScript
- Zapier Platform Core (v18.0.1)
- Vitest (for testing)

## License

Private project
