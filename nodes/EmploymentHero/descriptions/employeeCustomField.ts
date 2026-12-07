import type { INodeProperties } from "n8n-workflow";

const resource = "employeeCustomField";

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
        name: "Bulk Update Employee Custom Fields",
        value: "bulkupdateemployeecustomfields",
        action: "Bulk update employee custom fields",
      },
      {
        name: "Get Employee Custom Fields",
        value: "getemployeecustomfields",
        action: "Get employee custom fields",
      },
      {
        name: "Update Employee Custom Field",
        value: "updateemployeecustomfield",
        action: "Update employee custom field",
      },
    ],
    default: "bulkupdateemployeecustomfields",
  },

  {
    displayName: "Organisation ID",
    name: "bulkupdateemployeecustomfields_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkupdateemployeecustomfields"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "bulkupdateemployeecustomfields_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkupdateemployeecustomfields"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Custom Fields",
    name: "bulkupdateemployeecustomfields_b_custom_fields",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkupdateemployeecustomfields"],
      },
    },
    description:
      "List of custom field update entries. Only fields included in this array are updated, all other custom fields for the employee retain their existing values.",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeecustomfields_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeecustomfields"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getemployeecustomfields_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeecustomfields"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_60",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeecustomfields"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemployeecustomfields_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemployeecustomfields_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemployeecustomfield_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecustomfield"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateemployeecustomfield_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecustomfield"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Custom Field ID",
    name: "updateemployeecustomfield_p_custom_field_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecustomfield"],
      },
    },
    description: "The ID of the custom field definition",
  },

  {
    displayName: "Update Fields",
    name: "fields_61",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecustomfield"],
      },
    },
    options: [
      {
        displayName: "Option IDs",
        name: "updateemployeecustomfield_b_option_ids",
        type: "json",
        default: "[]",
        description:
          "UUIDs of the selected custom field option records. Use for single_select and multi_select fields. Pass an empty array to clear.",
      },
      {
        displayName: "Value",
        name: "updateemployeecustomfield_b_value",
        type: "string",
        default: "",
        description:
          "The text value to set. Use for free_text fields only. Pass an empty string to clear the value.",
      },
    ],
  },
];
