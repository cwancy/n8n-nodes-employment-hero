import type { Icon, ICredentialType, INodeProperties } from "n8n-workflow";

export class EmploymentHeroOAuth2Api implements ICredentialType {
  name = "employmentHeroOAuth2Api";

  displayName = "Employment Hero OAuth2 API";

  icon: Icon = {
    light: "file:../icons/employmentHero.png",
    dark: "file:../icons/employmentHero.dark.png",
  };

  documentationUrl =
    "https://developer.employmenthero.com/api-references/authentication";

  extends = ["oAuth2Api"];

  properties: INodeProperties[] = [
    {
      displayName: "Grant Type",
      name: "grantType",
      type: "hidden",
      default: "pkce",
    },
    {
      displayName: "Authorization URL",
      name: "authUrl",
      type: "hidden",
      default: "https://oauth.employmenthero.com/oauth2/authorize",
    },
    {
      displayName: "Access Token URL",
      name: "accessTokenUrl",
      type: "hidden",
      default: "https://oauth.employmenthero.com/oauth2/token",
    },
    {
      displayName: "Authentication",
      name: "authentication",
      type: "hidden",
      default: "body",
    },
    {
      displayName: "Scope",
      name: "scope",
      type: "hidden",
      default: "",
    },
  ];
}
