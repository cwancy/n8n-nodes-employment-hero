# n8n-nodes-employment-hero

[![npm version](https://img.shields.io/npm/v/n8n-nodes-employment-hero?logo=npm&color=CB3837)](https://www.npmjs.com/package/n8n-nodes-employment-hero)
[![npm downloads](https://img.shields.io/npm/dm/n8n-nodes-employment-hero)](https://www.npmjs.com/package/n8n-nodes-employment-hero)
[![npm license](https://img.shields.io/npm/l/n8n-nodes-employment-hero)](https://www.npmjs.com/package/n8n-nodes-employment-hero)

This is an n8n community node for the Employment Hero HR platform. It exposes the REST endpoints documented at [developer.employmenthero.com](https://developer.employmenthero.com/api-references/) as n8n operations.

All logos, trademarks and marketing material relating to Employment Hero belong solely to Employment Hero.

> [!WARNING]
> Some features may lack functionality before the release of version 1.0.0. Please be mindful that there may be breaking changes between now and version 1.0.0. Various enum fields may have inconsistencies or errors when compared to Employment Hero docs. Please create an issue if you spot anything.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Releasing](#releasing)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Operations

The node covers 291 operations across 64 resources. Resources and operations follow the sections and order of the Employment Hero API reference, so `Asset`, `Employee`, `Leave Request` and `Timesheet Entry` in n8n match the same names in the docs. Each operation maps to one endpoint.

List operations take their query parameters in a Filters collection. Filters that the API documents as nested objects, such as the disciplinary summary name filters, take a JSON object and are sent as `name_filters[entity]=...`. Array filters take a JSON array and are sent as repeated parameters. Parameters that the API marks as required are labelled `Required.` in the filter description.

Create and update operations send required fields as individual parameters and the remaining fields in an Additional Fields or Update Fields collection. Fields typed as arrays or objects in the API take JSON, for example `["Laptop"]` or `{"member_id":"..."}`.

File upload operations (asset files, certification files, goal files and the rest) send `multipart/form-data`. Each file entry names the binary property on the incoming item that holds the file, defaulting to `data`, so put the file on the item with a Read Binary File or HTTP Request node before the upload step.

## Credentials

Create an OAuth 2.0 application in the Employment Hero developer portal. The portal is available on Platinum plans and above, and you reach it from the menu under your profile name in the HR platform. The portal gives you a client ID and client secret.

In the portal, set the redirect URL to the OAuth Redirect URL that n8n shows in the credential. The credential uses the PKCE grant type with these endpoints:

- Authorization URL: `https://oauth.employmenthero.com/oauth2/authorize`
- Access Token URL: `https://oauth.employmenthero.com/oauth2/token`

Access tokens expire after 15 minutes. n8n refreshes them with the refresh token, which currently has no expiry, so the credential stays valid until access is revoked. Refresh tokens are sensitive; they act as a long-lived key to the organisation.

The account used during authorization can only reach the data its roles and permissions allow. Use an admin or owner account when the workflow needs the whole organisation.

## Compatibility

Requires n8n with community node support and `n8nNodesApiVersion` 1.

## Usage

Select a resource, then an operation. Most operations need an organisation ID, and operations on a single record also need that record's ID. List operations accept pagination through `page_index` and `item_per_page` in the Filters collection, plus any filters the endpoint documents.

The node returns the response body as Employment Hero sends it, so response data sits under the `data` key.

Refer to the [Employment Hero API reference](https://developer.employmenthero.com/api-references/) for the fields each endpoint accepts.

## Releasing

Publishing runs in GitHub Actions. Pushing a version tag starts `.github/workflows/publish.yml`, which checks that the tag matches the version in `package.json`, installs dependencies, and runs `npm run release`. That command lints, builds, and publishes to npm with provenance enabled.

npm records the provenance attestation against this repository, commit, and workflow. The publish job requests `id-token: write` so GitHub signs the attestation through its OIDC provider. Provenance requires a public repository and a public package.

One-time npm setup:

1. Publish the package once so it exists on npmjs.com. Use a granular access token stored as the `NPM_TOKEN` repository secret for this first publish.
2. In the package settings on npmjs.com, open Publish access, then Trusted Publishers, and add a GitHub Actions publisher for owner `cwancy`, repository `n8n-nodes-employment-hero`, and workflow `publish.yml`.
3. After the first trusted publishing run succeeds, revoke the temporary token and delete the `NPM_TOKEN` secret.

Authentication resolution, in order:

1. If `NPM_TOKEN` is set and `npm whoami` accepts it, the workflow writes the token to a private `.npmrc` and publishes with it.
2. If `NPM_TOKEN` is absent, revoked, malformed, or rejected, the workflow warns and publishes through npm Trusted Publishing (OIDC) instead.
3. If a publish attempt with the token fails (for example a read-only token, or 2FA enforced on the account), the workflow retries once with OIDC. The retry is skipped when the version is already on the registry.

The token path is therefore optional. A token must be a granular access token with read and write access to this package; npm requires 2FA bypass or an automation token when the account enforces 2FA.

To publish a release:

```bash
npm run release
```

The command lints, builds, prompts for a version bump, updates `CHANGELOG.md`, commits, tags, pushes the tag, and creates a GitHub release. The tag push triggers the publish workflow. The GitHub release step needs either a `GITHUB_TOKEN` environment variable or an authenticated `gh` CLI.

Do not run `npm publish` directly. The `prepublishOnly` hook blocks direct publishing so releases go through the workflow and carry a provenance statement.

Verify a published version with:

```bash
npm audit signatures
```

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Employment Hero API reference](https://developer.employmenthero.com/api-references/)
- [Employment Hero authentication](https://developer.employmenthero.com/api-references/authentication)
