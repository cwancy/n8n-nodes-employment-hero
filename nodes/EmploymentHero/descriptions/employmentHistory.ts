import type { INodeProperties } from "n8n-workflow";

const resource = "employmentHistory";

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
        name: "Create Employment History",
        value: "createemploymenthistory",
        action: "Create employment history",
      },
      {
        name: "Delete Employment History",
        value: "deleteemploymenthistory",
        action: "Delete employment history",
      },
      {
        name: "Get Employment Histories",
        value: "getemploymenthistories",
        action: "Get employment histories",
      },
      {
        name: "Update Employment History",
        value: "updateemploymenthistory",
        action: "Update employment history",
      },
    ],
    default: "createemploymenthistory",
  },

  {
    displayName: "Organisation ID",
    name: "createemploymenthistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemploymenthistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "createemploymenthistory_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemploymenthistory"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Title",
    name: "createemploymenthistory_b_title",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemploymenthistory"],
      },
    },
    description: "The job title of the employee for this entry",
  },

  {
    displayName: "Start Date",
    name: "createemploymenthistory_b_start_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemploymenthistory"],
      },
    },
    description: "The start date in YYYY-MM-DD format",
  },

  {
    displayName: "Additional Fields",
    name: "fields_65",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemploymenthistory"],
      },
    },
    options: [
      {
        displayName: "Contract Type",
        name: "createemploymenthistory_b_contract_type",
        type: "options",
        default: "Fixed term",
        options: [
          {
            name: "Casual",
            value: "Casual",
          },
          {
            name: "Fixed Term",
            value: "Fixed term",
          },
          {
            name: "Maximum Term (AU)",
            value: "Maximum term (AU)",
          },
          {
            name: "Permanent",
            value: "Permanent",
          },
          {
            name: "Zero Hours/casual (UK)",
            value: "Zero hours/casual (UK)",
          },
        ],
        description:
          "The contract type. Maximum term is available only for Australian organisations with maximum term management enabled. Zero hours/casual is available only for UK organisations and requires the Casual employment type.",
      },
      {
        displayName: "Employment Type",
        name: "createemploymenthistory_b_employment_type",
        type: "string",
        default: "",
        description:
          "The employment type. Valid values depend on the employee's work country and organisation. Common values: Full-time, Part-time, Casual.",
      },
      {
        displayName: "End Date",
        name: "createemploymenthistory_b_end_date",
        type: "string",
        default: "",
        description:
          "The end date in YYYY-MM-DD format. Required when contract_type is Fixed term or Maximum term.",
      },
      {
        displayName: "Industry Standard Job Title",
        name: "createemploymenthistory_b_industry_standard_job_title",
        type: "string",
        default: "",
      },
      {
        displayName: "Reason For Change",
        name: "createemploymenthistory_b_reason_for_change",
        type: "options",
        default: "New hire - external appointment",
        options: [
          {
            name: "New Hire - External Appointment",
            value: "New hire - external appointment",
          },
          {
            name: "Promotion",
            value: "Promotion",
          },
          {
            name: "Rehire - External Appointment",
            value: "Rehire - external appointment",
          },
          {
            name: "Role Change - Internal Appointment",
            value: "Role change - internal appointment",
          },
          {
            name: "Secondment/temporary Role Change",
            value: "Secondment/temporary role change",
          },
        ],
        description:
          "The reason for the change. Saved only for Australian organisations with WGEA fields enabled; ignored otherwise.",
      },
      {
        displayName: "Retain Certifications",
        name: "createemploymenthistory_b_retain_certifications",
        type: "boolean",
        default: false,
        description:
          "Whether to retain job-title-based certifications when the title changes. Ignored unless certification job title assignment is enabled for the organisation.",
      },
      {
        displayName: "Termination Conditions",
        name: "createemploymenthistory_b_termination_conditions",
        type: "string",
        default: "",
        description:
          "Free text recorded when contract_type is Maximum term. Ignored for other contract types. Maximum 1000 characters.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteemploymenthistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemploymenthistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "deleteemploymenthistory_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemploymenthistory"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "ID",
    name: "deleteemploymenthistory_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemploymenthistory"],
      },
    },
    description: "The ID of the employment history entry to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getemploymenthistories_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemploymenthistories"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getemploymenthistories_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemploymenthistories"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_66",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemploymenthistories"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemploymenthistories_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemploymenthistories_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemploymenthistory_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymenthistory"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateemploymenthistory_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymenthistory"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "ID",
    name: "updateemploymenthistory_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymenthistory"],
      },
    },
    description: "The ID of the employment history entry to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_67",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemploymenthistory"],
      },
    },
    options: [
      {
        displayName: "Contract Type",
        name: "updateemploymenthistory_b_contract_type",
        type: "options",
        default: "Fixed term",
        options: [
          {
            name: "Casual",
            value: "Casual",
          },
          {
            name: "Fixed Term",
            value: "Fixed term",
          },
          {
            name: "Maximum Term (AU)",
            value: "Maximum term (AU)",
          },
          {
            name: "Permanent",
            value: "Permanent",
          },
          {
            name: "Zero Hours/casual (UK)",
            value: "Zero hours/casual (UK)",
          },
        ],
        description:
          "The contract type. Maximum term is available only for Australian organisations with maximum term management enabled. Zero hours/casual is available only for UK organisations and requires the Casual employment type.",
      },
      {
        displayName: "Employment Type",
        name: "updateemploymenthistory_b_employment_type",
        type: "string",
        default: "",
        description:
          "The employment type. Valid values depend on the employee's work country and organisation. Common values: Full-time, Part-time, Casual.",
      },
      {
        displayName: "End Date",
        name: "updateemploymenthistory_b_end_date",
        type: "string",
        default: "",
        description:
          "The end date in YYYY-MM-DD format. Required when contract_type is sent as Fixed term or Maximum term.",
      },
      {
        displayName: "Industry Standard Job Title",
        name: "updateemploymenthistory_b_industry_standard_job_title",
        type: "string",
        default: "",
      },
      {
        displayName: "Reason For Change",
        name: "updateemploymenthistory_b_reason_for_change",
        type: "options",
        default: "New hire - external appointment",
        options: [
          {
            name: "New Hire - External Appointment",
            value: "New hire - external appointment",
          },
          {
            name: "Promotion",
            value: "Promotion",
          },
          {
            name: "Rehire - External Appointment",
            value: "Rehire - external appointment",
          },
          {
            name: "Role Change - Internal Appointment",
            value: "Role change - internal appointment",
          },
          {
            name: "Secondment/temporary Role Change",
            value: "Secondment/temporary role change",
          },
        ],
        description:
          "The reason for the change. Saved only for Australian organisations with WGEA fields enabled; ignored otherwise.",
      },
      {
        displayName: "Retain Certifications",
        name: "updateemploymenthistory_b_retain_certifications",
        type: "boolean",
        default: false,
        description:
          "Whether to retain job-title-based certifications when the title changes. Ignored unless certification job title assignment is enabled for the organisation.",
      },
      {
        displayName: "Start Date",
        name: "updateemploymenthistory_b_start_date",
        type: "string",
        default: "",
        description: "The start date in YYYY-MM-DD format",
      },
      {
        displayName: "Termination Conditions",
        name: "updateemploymenthistory_b_termination_conditions",
        type: "string",
        default: "",
        description:
          "Free text recorded when contract_type is Maximum term. Ignored for other contract types. Maximum 1000 characters.",
      },
      {
        displayName: "Title",
        name: "updateemploymenthistory_b_title",
        type: "string",
        default: "",
        description: "The job title of the employee for this entry",
      },
    ],
  },
];
