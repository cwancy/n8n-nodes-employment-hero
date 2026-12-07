import type { INodeProperties } from "n8n-workflow";

const resource = "taxDeclaration";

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
        name: "Get Tax Declaration V1",
        value: "gettaxdeclarationv1",
        action: "Get tax declaration V1",
      },
      {
        name: "Get Tax Declaration V2",
        value: "gettaxdeclarationv2",
        action: "Get tax declaration V2",
      },
    ],
    default: "gettaxdeclarationv1",
  },

  {
    displayName: "Organisation ID",
    name: "gettaxdeclarationv1_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettaxdeclarationv1"],
      },
    },
    description: "The Organisation ID to use in the request path",
  },

  {
    displayName: "Employee ID",
    name: "gettaxdeclarationv1_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettaxdeclarationv1"],
      },
    },
    description: "The Employee ID to use in the request path",
  },

  {
    displayName: "Organisation ID",
    name: "gettaxdeclarationv2_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettaxdeclarationv2"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "gettaxdeclarationv2_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettaxdeclarationv2"],
      },
    },
    description: "The ID of the employee to retrieve",
  },
];
