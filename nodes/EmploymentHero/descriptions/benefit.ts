import type { INodeProperties } from "n8n-workflow";

const resource = "benefit";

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
        name: "Get Benefits",
        value: "getbenefits",
        action: "Get benefits",
      },
    ],
    default: "getbenefits",
  },

  {
    displayName: "Organisation ID",
    name: "getbenefits_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getbenefits"],
      },
    },
    description: "The ID of the organisation to retrieve benefits for",
  },
];
