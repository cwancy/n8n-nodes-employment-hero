import type { INodeProperties } from "n8n-workflow";

const resource = "employeeBenefit";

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
        name: "Assign Employee Benefit",
        value: "assignemployeebenefit",
        action: "Assign employee benefit",
      },
      {
        name: "Delete Employee Benefit",
        value: "deleteemployeebenefit",
        action: "Delete employee benefit",
      },
      {
        name: "Get Employee Benefits",
        value: "getemployeebenefits",
        action: "Get employee benefits",
      },
      {
        name: "Get Organisation Employee Benefits",
        value: "getorganisationemployeebenefits",
        action: "Get organisation employee benefits",
      },
      {
        name: "Update Employee Benefit",
        value: "updateemployeebenefit",
        action: "Update employee benefit",
      },
    ],
    default: "assignemployeebenefit",
  },

  {
    displayName: "Organisation ID",
    name: "assignemployeebenefit_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignemployeebenefit"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "assignemployeebenefit_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignemployeebenefit"],
      },
    },
    description: "The ID of the employee to assign the benefit to",
  },

  {
    displayName: "Benefit ID",
    name: "assignemployeebenefit_b_benefit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignemployeebenefit"],
      },
    },
    description:
      "The ID of the benefit definition to assign. Must belong to the same organisation.",
  },

  {
    displayName: "Effective From",
    name: "assignemployeebenefit_b_effective_from",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignemployeebenefit"],
      },
    },
    description:
      "The date the benefit assignment takes effect (YYYY-MM-DD format)",
  },

  {
    displayName: "Additional Fields",
    name: "fields_55",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["assignemployeebenefit"],
      },
    },
    options: [
      {
        displayName: "Amount",
        name: "assignemployeebenefit_b_amount",
        type: "number",
        default: 0,
        description: "The monetary amount for this benefit assignment",
      },
      {
        displayName: "Comment",
        name: "assignemployeebenefit_b_comment",
        type: "string",
        default: "",
        description: "An optional note about this benefit assignment",
      },
      {
        displayName: "Effective Until",
        name: "assignemployeebenefit_b_effective_until",
        type: "string",
        default: "",
        description: "The date the benefit assignment ends (YYYY-MM-DD format)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteemployeebenefit_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemployeebenefit"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "deleteemployeebenefit_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemployeebenefit"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Employee Benefit ID",
    name: "deleteemployeebenefit_p_employee_benefit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemployeebenefit"],
      },
    },
    description: "The ID of the employee benefit assignment to remove",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeebenefits_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeebenefits"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "getemployeebenefits_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeebenefits"],
      },
    },
    description: "The ID of the employee to retrieve benefit assignments for",
  },

  {
    displayName: "Organisation ID",
    name: "getorganisationemployeebenefits_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorganisationemployeebenefits"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_56",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getorganisationemployeebenefits"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getorganisationemployeebenefits_q_item_per_page",
        type: "number",
        default: 0,
        description:
          "Number of items per page (1,100). (Default: 20, Max: 100).",
      },
      {
        displayName: "Page Index",
        name: "getorganisationemployeebenefits_q_page_index",
        type: "number",
        default: 0,
        description:
          "Page number (must be a positive integer). (Default: 1, Min: 1).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemployeebenefit_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeebenefit"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateemployeebenefit_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeebenefit"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Employee Benefit ID",
    name: "updateemployeebenefit_p_employee_benefit_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeebenefit"],
      },
    },
    description: "The ID of the employee benefit assignment to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_57",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeebenefit"],
      },
    },
    options: [
      {
        displayName: "Amount",
        name: "updateemployeebenefit_b_amount",
        type: "number",
        default: 0,
        description: "The monetary amount for this benefit assignment",
      },
      {
        displayName: "Comment",
        name: "updateemployeebenefit_b_comment",
        type: "string",
        default: "",
        description: "An optional note about this benefit assignment",
      },
      {
        displayName: "Effective From",
        name: "updateemployeebenefit_b_effective_from",
        type: "string",
        default: "",
        description:
          "The date the benefit assignment takes effect (YYYY-MM-DD format)",
      },
      {
        displayName: "Effective Until",
        name: "updateemployeebenefit_b_effective_until",
        type: "string",
        default: "",
        description: "The date the benefit assignment ends (YYYY-MM-DD format)",
      },
    ],
  },
];
