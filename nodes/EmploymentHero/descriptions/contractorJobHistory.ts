import type { INodeProperties } from "n8n-workflow";

const resource = "contractorJobHistory";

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
        name: "Create Job History",
        value: "createjobhistory",
        action: "Create job history",
      },
      {
        name: "Delete Job History",
        value: "deletejobhistory",
        action: "Delete job history",
      },
      {
        name: "Get Job Histories",
        value: "getjobhistories",
        action: "Get job histories",
      },
      {
        name: "Update Job History",
        value: "updatejobhistory",
        action: "Update job history",
      },
    ],
    default: "createjobhistory",
  },

  {
    displayName: "Organisation ID",
    name: "createjobhistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createjobhistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "createjobhistory_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createjobhistory"],
      },
    },
    description: "The ID of the independent contractor",
  },

  {
    displayName: "Job Title",
    name: "createjobhistory_b_job_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createjobhistory"],
      },
    },
    description: "The title of the job position",
  },

  {
    displayName: "Start Date",
    name: "createjobhistory_b_start_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createjobhistory"],
      },
    },
    description: "The date when the job position started, in YYYY-MM-DD format",
  },

  {
    displayName: "Additional Fields",
    name: "fields_24",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createjobhistory"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "createjobhistory_b_end_date",
        type: "string",
        default: "",
        description:
          "The date when the job position ended, in YYYY-MM-DD format. Must be on or after start_date.",
      },
      {
        displayName: "Payment Term",
        name: "createjobhistory_b_payment_term",
        type: "options",
        default: "Weekly",
        options: [
          {
            name: "Fortnightly",
            value: "Fortnightly",
          },
          {
            name: "Monthly",
            value: "Monthly",
          },
          {
            name: "Weekly",
            value: "Weekly",
          },
        ],
        description: "The payment frequency for the position",
      },
      {
        displayName: "Service Description",
        name: "createjobhistory_b_service_description",
        type: "string",
        default: "",
        description:
          "Description of the service or role performed. Must not be blank when provided.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletejobhistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletejobhistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "deletejobhistory_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletejobhistory"],
      },
    },
    description: "The ID of the independent contractor",
  },

  {
    displayName: "ID",
    name: "deletejobhistory_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletejobhistory"],
      },
    },
    description: "The ID of the job history entry to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getjobhistories_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getjobhistories"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getjobhistories_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getjobhistories"],
      },
    },
    description: "The ID of the employee to retrieve job history for",
  },

  {
    displayName: "Filters",
    name: "filters_25",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getjobhistories"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getjobhistories_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getjobhistories_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatejobhistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatejobhistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updatejobhistory_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatejobhistory"],
      },
    },
    description: "The ID of the independent contractor",
  },

  {
    displayName: "ID",
    name: "updatejobhistory_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatejobhistory"],
      },
    },
    description: "The ID of the job history entry to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_26",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatejobhistory"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "updatejobhistory_b_end_date",
        type: "string",
        default: "",
        description:
          "The date when the job position ended, in YYYY-MM-DD format. Must be on or after start_date.",
      },
      {
        displayName: "Job Title",
        name: "updatejobhistory_b_job_title",
        type: "string",
        default: "",
        description: "The title of the job position",
      },
      {
        displayName: "Payment Term",
        name: "updatejobhistory_b_payment_term",
        type: "options",
        default: "Weekly",
        options: [
          {
            name: "Fortnightly",
            value: "Fortnightly",
          },
          {
            name: "Monthly",
            value: "Monthly",
          },
          {
            name: "Weekly",
            value: "Weekly",
          },
        ],
        description: "The payment frequency for the position",
      },
      {
        displayName: "Service Description",
        name: "updatejobhistory_b_service_description",
        type: "string",
        default: "",
        description:
          "Description of the service or role performed. Must not be blank when provided.",
      },
      {
        displayName: "Start Date",
        name: "updatejobhistory_b_start_date",
        type: "string",
        default: "",
        description:
          "The date when the job position started, in YYYY-MM-DD format",
      },
    ],
  },
];
