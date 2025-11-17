# Postman Collections

This directory contains Postman collections for API testing and documentation.

## Collections

Place your Postman collection JSON files here:

- `api-collection.json` - Main API collection
- `environment-dev.json` - Development environment variables
- `environment-prod.json` - Production environment variables

## Usage

### Import Collections

1. Open Postman
2. Click "Import"
3. Select the collection JSON files from this directory

### Environment Variables

Set up environment variables in Postman:

**Development**:
- `base_url`: https://dev-api.project-name.nxty.ai
- `environment`: development

**Production**:
- `base_url`: https://api.project-name.nxty.ai
- `environment`: production

## Exporting Collections

When updating API endpoints, export the updated Postman collection:

1. In Postman, click the "..." menu on the collection
2. Select "Export"
3. Choose "Collection v2.1"
4. Save to this directory
5. Commit the changes to git

## API Documentation

Postman collections serve as living API documentation. Keep them updated when:
- Adding new endpoints
- Modifying request/response formats
- Updating authentication methods
- Changing API versions

## Running Collections in CI

You can run Postman collections in CI using Newman:

```bash
npm install -g newman
newman run postman/api-collection.json -e postman/environment-dev.json
```
