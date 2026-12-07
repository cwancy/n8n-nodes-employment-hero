import type { INodeProperties } from "n8n-workflow";

const resource = "formTemplate";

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
        name: "Create Form Template",
        value: "createformtemplate",
        action: "Create form template",
      },
      {
        name: "Delete Form Template",
        value: "deleteformtemplate",
        action: "Delete form template",
      },
      {
        name: "Get Form Template",
        value: "getformtemplate",
        action: "Get form template",
      },
      {
        name: "Get Form Templates",
        value: "getformtemplates",
        action: "Get form templates",
      },
      {
        name: "Update Form Template",
        value: "updateformtemplate",
        action: "Update form template",
      },
    ],
    default: "createformtemplate",
  },

  {
    displayName: "Organisation ID",
    name: "createformtemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformtemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createformtemplate_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformtemplate"],
      },
    },
    description:
      "The name of the form template. Must be unique within the organisation (max 255 characters).",
  },

  {
    displayName: "Category ID",
    name: "createformtemplate_b_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformtemplate"],
      },
    },
    description:
      "The ID of the category to assign to this template. Must belong to the organisation.",
  },

  {
    displayName: "Sections",
    name: "createformtemplate_b_sections",
    type: "json",
    required: true,
    default: "{}",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformtemplate"],
      },
    },
    description:
      "The sections of the form template. At least one section is required.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_79",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformtemplate"],
      },
    },
    options: [
      {
        displayName: "Description",
        name: "createformtemplate_b_description",
        type: "string",
        default: "",
        description: "An optional description of the form template",
      },
      {
        displayName: "Employee File View Policies",
        name: "createformtemplate_b_employee_file_view_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Affected Employee",
            value: "affected_employee",
          },
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Who can view submitted responses for this template in the employee file",
      },
      {
        displayName: "Submission Policies",
        name: "createformtemplate_b_submission_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Additional roles allowed to submit the form on behalf of the affected employee. self submission is always enabled and does not need to be specified.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteformtemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteformtemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Template ID",
    name: "deleteformtemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteformtemplate"],
      },
    },
    description:
      "The ID of the form template to delete. System templates cannot be deleted.",
  },

  {
    displayName: "Organisation ID",
    name: "getformtemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformtemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Template ID",
    name: "getformtemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformtemplate"],
      },
    },
    description: "The ID of the form template",
  },

  {
    displayName: "Organisation ID",
    name: "getformtemplates_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformtemplates"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_80",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformtemplates"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getformtemplates_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getformtemplates_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateformtemplate_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateformtemplate"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Template ID",
    name: "updateformtemplate_p_template_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateformtemplate"],
      },
    },
    description:
      "The ID of the form template to update. System templates cannot be updated.",
  },

  {
    displayName: "Update Fields",
    name: "fields_81",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateformtemplate"],
      },
    },
    options: [
      {
        displayName: "Category ID",
        name: "updateformtemplate_b_category_id",
        type: "string",
        default: "",
        description:
          "The ID of the category to assign to this template. Must belong to the organisation.",
      },
      {
        displayName: "Description",
        name: "updateformtemplate_b_description",
        type: "string",
        default: "",
        description: "A description of the form template",
      },
      {
        displayName: "Employee File View Policies",
        name: "updateformtemplate_b_employee_file_view_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Affected Employee",
            value: "affected_employee",
          },
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Who can view submitted responses for this template in the employee file. Pass an empty array to clear all policies.",
      },
      {
        displayName: "Name",
        name: "updateformtemplate_b_name",
        type: "string",
        default: "",
        description:
          "The name of the form template. Must be unique within the organisation (max 255 characters).",
      },
      {
        displayName: "Sections",
        name: "updateformtemplate_b_sections",
        type: "json",
        default: "{}",
        description:
          "The sections of the form template. When provided, replaces all existing sections entirely. At least one section is required. Omit this field to leave existing sections unchanged.",
      },
      {
        displayName: "Submission Policies",
        name: "updateformtemplate_b_submission_policies",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Primary Manager",
            value: "primary_manager",
          },
          {
            name: "Secondary Manager",
            value: "secondary_manager",
          },
        ],
        description:
          "Additional roles allowed to submit the form on behalf of the affected employee. self submission is always enabled and does not need to be specified. Pass an empty array to clear all additional policies.",
      },
    ],
  },
];
