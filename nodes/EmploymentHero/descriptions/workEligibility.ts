import type { INodeProperties } from "n8n-workflow";

const resource = "workEligibility";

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
        name: "Get Work Eligibility",
        value: "getworkeligibility",
        action: "Get work eligibility",
      },
    ],
    default: "getworkeligibility",
  },

  {
    displayName: "Organisation ID",
    name: "getworkeligibility_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkeligibility"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getworkeligibility_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkeligibility"],
      },
    },
    description: "The ID of the employee to retrieve",
  },
];
