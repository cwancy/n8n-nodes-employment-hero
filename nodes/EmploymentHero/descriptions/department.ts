import type { INodeProperties } from "n8n-workflow";

const resource = "department";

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
        name: "Create Department",
        value: "createdepartment",
        action: "Create department",
      },
      {
        name: "Disable Department",
        value: "disabledepartment",
        action: "Disable department",
      },
      {
        name: "Enable Department",
        value: "enabledepartment",
        action: "Enable department",
      },
      {
        name: "Get Department",
        value: "getdepartment",
        action: "Get department",
      },
      {
        name: "Get Departments",
        value: "getdepartments",
        action: "Get departments",
      },
      {
        name: "Update Department",
        value: "updatedepartment",
        action: "Update department",
      },
    ],
    default: "createdepartment",
  },

  {
    displayName: "Organisation ID",
    name: "createdepartment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdepartment"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Work Site ID",
    name: "createdepartment_b_work_site_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdepartment"],
      },
    },
    description: "UUID of an existing work site",
  },

  {
    displayName: "Name",
    name: "createdepartment_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdepartment"],
      },
    },
    description: "Department name",
  },

  {
    displayName: "Additional Fields",
    name: "fields_37",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createdepartment"],
      },
    },
    options: [
      {
        displayName: "Clock In Time",
        name: "createdepartment_b_clock_in_time",
        type: "string",
        default: "",
        description: 'Clock-in time (e.g., "09:00", "9:00 AM")',
      },
      {
        displayName: "Clock Out Time",
        name: "createdepartment_b_clock_out_time",
        type: "string",
        default: "",
        description: 'Clock-out time (e.g., "17:00", "5:00 PM")',
      },
      {
        displayName: "Days Applied",
        name: "createdepartment_b_days_applied",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Friday",
            value: "Friday",
          },
          {
            name: "Monday",
            value: "Monday",
          },
          {
            name: "Saturday",
            value: "Saturday",
          },
          {
            name: "Sunday",
            value: "Sunday",
          },
          {
            name: "Thursday",
            value: "Thursday",
          },
          {
            name: "Tuesday",
            value: "Tuesday",
          },
          {
            name: "Wednesday",
            value: "Wednesday",
          },
        ],
        description: "Days of week",
      },
      {
        displayName: "Member IDs",
        name: "createdepartment_b_member_ids",
        type: "json",
        default: "[]",
        description: "Array of member UUIDs to assign to the department",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "disabledepartment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disabledepartment"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Department ID",
    name: "disabledepartment_p_department_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["disabledepartment"],
      },
    },
    description: "The ID of the department",
  },

  {
    displayName: "Organisation ID",
    name: "enabledepartment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["enabledepartment"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Department ID",
    name: "enabledepartment_p_department_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["enabledepartment"],
      },
    },
    description: "The ID of the department",
  },

  {
    displayName: "Organisation ID",
    name: "getdepartment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdepartment"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Department ID",
    name: "getdepartment_p_department_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdepartment"],
      },
    },
    description: "The ID of the department",
  },

  {
    displayName: "Organisation ID",
    name: "getdepartments_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdepartments"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_38",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getdepartments"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getdepartments_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getdepartments_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatedepartment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatedepartment"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Department ID",
    name: "updatedepartment_p_department_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatedepartment"],
      },
    },
    description: "The ID of the department",
  },

  {
    displayName: "Update Fields",
    name: "fields_39",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatedepartment"],
      },
    },
    options: [
      {
        displayName: "Clock In Time",
        name: "updatedepartment_b_clock_in_time",
        type: "string",
        default: "",
        description: 'Clock-in time (e.g., "09:00", "9:00 AM")',
      },
      {
        displayName: "Clock Out Time",
        name: "updatedepartment_b_clock_out_time",
        type: "string",
        default: "",
        description: 'Clock-out time (e.g., "17:00", "5:00 PM")',
      },
      {
        displayName: "Days Applied",
        name: "updatedepartment_b_days_applied",
        type: "multiOptions",
        default: [],
        options: [
          {
            name: "Friday",
            value: "Friday",
          },
          {
            name: "Monday",
            value: "Monday",
          },
          {
            name: "Saturday",
            value: "Saturday",
          },
          {
            name: "Sunday",
            value: "Sunday",
          },
          {
            name: "Thursday",
            value: "Thursday",
          },
          {
            name: "Tuesday",
            value: "Tuesday",
          },
          {
            name: "Wednesday",
            value: "Wednesday",
          },
        ],
        description: "Days of week",
      },
      {
        displayName: "Member IDs",
        name: "updatedepartment_b_member_ids",
        type: "json",
        default: "[]",
        description: "Array of member UUIDs to assign to the department",
      },
      {
        displayName: "Name",
        name: "updatedepartment_b_name",
        type: "string",
        default: "",
        description: "Department name",
      },
    ],
  },
];
