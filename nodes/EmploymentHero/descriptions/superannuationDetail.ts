import type { INodeProperties } from "n8n-workflow";

const resource = "superannuationDetail";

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
        name: "Get Superannuation Detail V1",
        value: "getsuperannuationdetailv1",
        action: "Get superannuation detail V1",
      },
      {
        name: "Get Superannuation Detail V2",
        value: "getsuperannuationdetailv2",
        action: "Get superannuation detail V2",
      },
    ],
    default: "getsuperannuationdetailv1",
  },

  {
    displayName: "Organisation ID",
    name: "getsuperannuationdetailv1_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsuperannuationdetailv1"],
      },
    },
    description: "The Organisation ID to use in the request path",
  },

  {
    displayName: "Employee ID",
    name: "getsuperannuationdetailv1_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsuperannuationdetailv1"],
      },
    },
    description: "The Employee ID to use in the request path",
  },

  {
    displayName: "Organisation ID",
    name: "getsuperannuationdetailv2_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsuperannuationdetailv2"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getsuperannuationdetailv2_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getsuperannuationdetailv2"],
      },
    },
    description: "The ID of the employee to retrieve",
  },
];
