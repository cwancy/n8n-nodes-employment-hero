import type { INodeProperties } from "n8n-workflow";

const resource = "talentAssessment";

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
        name: "Create Employee Talent Assessment",
        value: "createemployeetalentassessment",
        action: "Create employee talent assessment",
      },
      {
        name: "Get Employee Talent Assessment",
        value: "getemployeetalentassessment",
        action: "Get employee talent assessment",
      },
      {
        name: "Get Employee Talent Assessment Histories",
        value: "getemployeetalentassessmenthistories",
        action: "Get employee talent assessment histories",
      },
      {
        name: "Get Talent Assessments",
        value: "gettalentassessments",
        action: "Get talent assessments",
      },
      {
        name: "Update Employee Talent Assessment",
        value: "updateemployeetalentassessment",
        action: "Update employee talent assessment",
      },
    ],
    default: "createemployeetalentassessment",
  },

  {
    displayName: "Organisation ID",
    name: "createemployeetalentassessment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemployeetalentassessment"],
      },
    },
    description: "The ID of the organisation the employee belongs to",
  },

  {
    displayName: "Employee ID",
    name: "createemployeetalentassessment_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemployeetalentassessment"],
      },
    },
    description: "The ID of the employee to create the talent assessment for",
  },

  {
    displayName: "Performance Rating",
    name: "createemployeetalentassessment_b_performance_rating",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemployeetalentassessment"],
      },
    },
    description:
      "The performance rating, from 1 to 3. A rating of 3 is the highest. (Min: 1, Max: 3).",
  },

  {
    displayName: "Potential Rating",
    name: "createemployeetalentassessment_b_potential_rating",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemployeetalentassessment"],
      },
    },
    description:
      "The potential rating, from 1 to 3. A rating of 3 is the highest. (Min: 1, Max: 3).",
  },

  {
    displayName: "Additional Fields",
    name: "fields_145",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemployeetalentassessment"],
      },
    },
    options: [
      {
        displayName: "Comment Visible To Employee",
        name: "createemployeetalentassessment_b_comment_visible_to_employee",
        type: "boolean",
        default: false,
        description:
          "Whether the employee can see the manager comment. (Default: false).",
      },
      {
        displayName: "Manager Comment",
        name: "createemployeetalentassessment_b_manager_comment",
        type: "string",
        default: "",
        description:
          "A comment from the reviewer. Can be up to 1000 characters.",
      },
      {
        displayName: "Scores Visible To Employee",
        name: "createemployeetalentassessment_b_scores_visible_to_employee",
        type: "boolean",
        default: false,
        description:
          "Whether the employee can see the ratings. (Default: false).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getemployeetalentassessment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeetalentassessment"],
      },
    },
    description: "The ID of the organisation the employee belongs to",
  },

  {
    displayName: "Employee ID",
    name: "getemployeetalentassessment_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeetalentassessment"],
      },
    },
    description: "The ID of the employee to retrieve the talent assessment for",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeetalentassessmenthistories_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeetalentassessmenthistories"],
      },
    },
    description: "The ID of the organisation the employee belongs to",
  },

  {
    displayName: "Employee ID",
    name: "getemployeetalentassessmenthistories_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeetalentassessmenthistories"],
      },
    },
    description:
      "The ID of the employee to retrieve the talent assessment history for",
  },

  {
    displayName: "Filters",
    name: "filters_146",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeetalentassessmenthistories"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getemployeetalentassessmenthistories_q_end_date",
        type: "string",
        default: "",
        description:
          "Only return assessments made on or before this UTC date (YYYY-MM-DD format). The whole day is included.",
      },
      {
        displayName: "Item Per Page",
        name: "getemployeetalentassessmenthistories_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemployeetalentassessmenthistories_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "getemployeetalentassessmenthistories_q_start_date",
        type: "string",
        default: "",
        description:
          "Only return assessments made on or after this UTC date (YYYY-MM-DD format)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "gettalentassessments_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettalentassessments"],
      },
    },
    description:
      "The ID of the organisation to retrieve talent assessments for",
  },

  {
    displayName: "Filters",
    name: "filters_147",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["gettalentassessments"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "gettalentassessments_q_end_date",
        type: "string",
        default: "",
        description:
          "Only consider assessments made on or before this UTC date (YYYY-MM-DD format). The whole day is included.",
      },
      {
        displayName: "Item Per Page",
        name: "gettalentassessments_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "gettalentassessments_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Start Date",
        name: "gettalentassessments_q_start_date",
        type: "string",
        default: "",
        description:
          "Only consider assessments made on or after this UTC date (YYYY-MM-DD format)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemployeetalentassessment_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeetalentassessment"],
      },
    },
    description: "The ID of the organisation the employee belongs to",
  },

  {
    displayName: "Employee ID",
    name: "updateemployeetalentassessment_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeetalentassessment"],
      },
    },
    description: "The ID of the employee the talent assessment belongs to",
  },

  {
    displayName: "Assessment ID",
    name: "updateemployeetalentassessment_p_assessment_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeetalentassessment"],
      },
    },
    description: "The ID of the talent assessment to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_148",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeetalentassessment"],
      },
    },
    options: [
      {
        displayName: "Comment Visible To Employee",
        name: "updateemployeetalentassessment_b_comment_visible_to_employee",
        type: "boolean",
        default: false,
        description: "Whether the employee can see the manager comment",
      },
      {
        displayName: "Manager Comment",
        name: "updateemployeetalentassessment_b_manager_comment",
        type: "string",
        default: "",
        description:
          "A comment from the reviewer. Can be up to 1000 characters. Send null to remove the comment.",
      },
      {
        displayName: "Performance Rating",
        name: "updateemployeetalentassessment_b_performance_rating",
        type: "number",
        default: 0,
        description:
          "The performance rating, from 1 to 3. A rating of 3 is the highest. (Min: 1, Max: 3).",
      },
      {
        displayName: "Potential Rating",
        name: "updateemployeetalentassessment_b_potential_rating",
        type: "number",
        default: 0,
        description:
          "The potential rating, from 1 to 3. A rating of 3 is the highest. (Min: 1, Max: 3).",
      },
      {
        displayName: "Scores Visible To Employee",
        name: "updateemployeetalentassessment_b_scores_visible_to_employee",
        type: "boolean",
        default: false,
        description: "Whether the employee can see the ratings",
      },
    ],
  },
];
