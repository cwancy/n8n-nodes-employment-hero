import type { INodeProperties } from "n8n-workflow";

const resource = "formCategory";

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
        name: "Create Form Category",
        value: "createformcategory",
        action: "Create form category",
      },
      {
        name: "Delete Form Category",
        value: "deleteformcategory",
        action: "Delete form category",
      },
      {
        name: "Get Form Categories",
        value: "getformcategories",
        action: "Get form categories",
      },
      {
        name: "Update Form Category",
        value: "updateformcategory",
        action: "Update form category",
      },
    ],
    default: "createformcategory",
  },

  {
    displayName: "Organisation ID",
    name: "createformcategory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformcategory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Name",
    name: "createformcategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createformcategory"],
      },
    },
    description:
      "The name of the form category. Must be unique within the organisation and cannot exceed 20 characters.",
  },

  {
    displayName: "Organisation ID",
    name: "deleteformcategory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteformcategory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form Category ID",
    name: "deleteformcategory_p_form_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteformcategory"],
      },
    },
    description:
      "The ID of the form category to delete. System categories cannot be deleted.",
  },

  {
    displayName: "Organisation ID",
    name: "getformcategories_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformcategories"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_78",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getformcategories"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getformcategories_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getformcategories_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateformcategory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateformcategory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Form Category ID",
    name: "updateformcategory_p_form_category_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateformcategory"],
      },
    },
    description: "The ID of the form category to update",
  },

  {
    displayName: "Name",
    name: "updateformcategory_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateformcategory"],
      },
    },
    description:
      "The new name for the form category. Must be unique within the organisation (case-insensitive) and cannot exceed 20 characters.",
  },
];
