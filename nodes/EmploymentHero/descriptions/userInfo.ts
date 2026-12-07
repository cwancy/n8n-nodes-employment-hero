import type { INodeProperties } from "n8n-workflow";

const resource = "userInfo";

export const description: INodeProperties[] = [
  {
    displayName: "Operation",
    name: "operation",
    type: "options",
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: [resource],
      },
    },
    options: [
      {
        name: "Get User Info",
        value: "getuserinfo",
        action: "Get user info",
      },
    ],
    default: "getuserinfo",
  },
];
