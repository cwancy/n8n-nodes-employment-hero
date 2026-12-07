import type { INodeProperties } from "n8n-workflow";

const resource = "payslip";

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
        name: "Generate Payslip PDF",
        value: "generatepayslippdf",
        action: "Generate payslip PDF",
      },
      {
        name: "Get Payslip",
        value: "getpayslip",
        action: "Get payslip",
      },
      {
        name: "Get Payslips",
        value: "getpayslips",
        action: "Get payslips",
      },
    ],
    default: "generatepayslippdf",
  },

  {
    displayName: "Organisation ID",
    name: "generatepayslippdf_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generatepayslippdf"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "generatepayslippdf_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generatepayslippdf"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Payslip ID",
    name: "generatepayslippdf_p_payslip_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["generatepayslippdf"],
      },
    },
    description: "The ID of the payslip to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getpayslip_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpayslip"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getpayslip_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpayslip"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Payslip ID",
    name: "getpayslip_p_payslip_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpayslip"],
      },
    },
    description: "The ID of the payslip to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getpayslips_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpayslips"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getpayslips_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpayslips"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_117",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getpayslips"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getpayslips_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getpayslips_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
