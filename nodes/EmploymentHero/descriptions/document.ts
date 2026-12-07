import type { INodeProperties } from "n8n-workflow";

const resource = "document";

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
        name: "Create Document",
        value: "createdocument",
        action: "Create document",
      },
      {
        name: "Get Documents",
        value: "getdocuments",
        action: "Get documents",
      },
    ],
    default: "createdocument",
  },

  {
    displayName: "Organisation ID",
    name: "createdocument_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdocument"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "createdocument_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdocument"],
      },
    },
    description: "The ID of the employee to upload the document for",
  },

  {
    displayName: "Additional Fields",
    name: "fields_41",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdocument"],
      },
    },
    options: [
      {
        displayName: "Access Permissions",
        name: "createdocument_b_access_permissions",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Direct Managers",
            value: "direct_managers",
          },
          {
            name: "Employee",
            value: "employee",
          },
          {
            name: "Indirect Managers",
            value: "indirect_managers",
          },
          {
            name: "Non Payroll",
            value: "non_payroll",
          },
          {
            name: "Payroll",
            value: "payroll",
          },
        ],
        description:
          "Array of access permission levels. Can be provided as comma-separated string or array.",
      },
      {
        displayName: "Name",
        name: "createdocument_b_name",
        type: "string",
        default: "",
        description: "Document name (defaults to filename if not provided)",
      },
      {
        displayName: "Tags",
        name: "createdocument_b_tags",
        type: "json",
        default: "[]",
        description:
          "Array of tags for the document. Can be provided as comma-separated string or array.",
      },
    ],
  },

  {
    displayName: "File",
    name: "createdocument_b_file",
    type: "string",
    required: true,
    default: "data",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdocument"],
      },
    },
    description: "The document file to upload",
  },

  {
    displayName: "Organisation ID",
    name: "getdocuments_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdocuments"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getdocuments_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdocuments"],
      },
    },
    description: "The ID of the employee to retrieve documents for",
  },

  {
    displayName: "Filters",
    name: "filters_42",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdocuments"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getdocuments_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getdocuments_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },
];
