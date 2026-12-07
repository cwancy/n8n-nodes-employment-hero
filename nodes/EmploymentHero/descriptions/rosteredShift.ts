import type { INodeProperties } from "n8n-workflow";

const resource = "rosteredShift";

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
        name: "Bulk Create Rostered Shifts",
        value: "bulkcreaterosteredshifts",
        action: "Bulk create rostered shifts",
      },
      {
        name: "Bulk Delete Rostered Shifts",
        value: "bulkdeleterosteredshifts",
        action: "Bulk delete rostered shifts",
      },
      {
        name: "Bulk Publish Rostered Shifts",
        value: "bulkpublishrosteredshifts",
        action: "Bulk publish rostered shifts",
      },
      {
        name: "Bulk Unpublish Rostered Shifts",
        value: "bulkunpublishrosteredshifts",
        action: "Bulk unpublish rostered shifts",
      },
      {
        name: "Get Roles/Tags",
        value: "getrolestags",
        action: "Get roles and tags",
      },
      {
        name: "Get Rostered Shift",
        value: "getrosteredshift",
        action: "Get rostered shift",
      },
      {
        name: "Get Rostered Shifts",
        value: "getrosteredshifts",
        action: "Get rostered shifts",
      },
      {
        name: "Get Rostered Shifts Bulk Job Status",
        value: "getrosteredshiftsbulkjobstatus",
        action: "Get rostered shifts bulk job status",
      },
      {
        name: "Get Rostered Shifts Cost",
        value: "getrosteredshiftscost",
        action: "Get rostered shifts cost",
      },
      {
        name: "Update Rostered Shift",
        value: "updaterosteredshift",
        action: "Update rostered shift",
      },
    ],
    default: "bulkcreaterosteredshifts",
  },

  {
    displayName: "Organisation ID",
    name: "bulkcreaterosteredshifts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreaterosteredshifts"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Start Date Time",
    name: "bulkcreaterosteredshifts_b_start_date_time",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreaterosteredshifts"],
      },
    },
    description: "Start date time of the rostered shifts",
  },

  {
    displayName: "End Date Time",
    name: "bulkcreaterosteredshifts_b_end_date_time",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreaterosteredshifts"],
      },
    },
    description: "End date time of the rostered shifts",
  },

  {
    displayName: "Number Of Shifts",
    name: "bulkcreaterosteredshifts_b_number_of_shifts",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreaterosteredshifts"],
      },
    },
    description:
      "Number of shifts to create, if this number is greater than the number of member_ids, the remaining shifts are created as open shifts",
  },

  {
    displayName: "Additional Fields",
    name: "fields_137",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkcreaterosteredshifts"],
      },
    },
    options: [
      {
        displayName: "Biddable Member IDs",
        name: "bulkcreaterosteredshifts_b_biddable_member_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of the biddable members for the open shifts (only applicable if member_ids is not provided)",
      },
      {
        displayName: "Breaks",
        name: "bulkcreaterosteredshifts_b_breaks",
        type: "json",
        default: "{}",
        description: "Breaks to create for the rostered shifts",
      },
      {
        displayName: "Location ID",
        name: "bulkcreaterosteredshifts_b_location_id",
        type: "string",
        default: "",
        description:
          "ID of the location to create rostered shifts for (cost centre based rostering only)",
      },
      {
        displayName: "Member IDs",
        name: "bulkcreaterosteredshifts_b_member_ids",
        type: "json",
        default: "[]",
        description: "IDs of the members to create rostered shifts for",
      },
      {
        displayName: "Notes",
        name: "bulkcreaterosteredshifts_b_notes",
        type: "string",
        default: "",
        description: "Notes for the rostered shifts",
      },
      {
        displayName: "Position ID",
        name: "bulkcreaterosteredshifts_b_position_id",
        type: "string",
        default: "",
        description:
          "ID of the position to create rostered shifts for (position based rostering only)",
      },
      {
        displayName: "Published",
        name: "bulkcreaterosteredshifts_b_published",
        type: "boolean",
        default: false,
        description:
          "Whether to publish the rostered shifts immediately after creation",
      },
      {
        displayName: "Work Site ID",
        name: "bulkcreaterosteredshifts_b_work_site_id",
        type: "string",
        default: "",
        description:
          "ID of the work site to create rostered shifts for (position based rostering only)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "bulkdeleterosteredshifts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkdeleterosteredshifts"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "IDs",
    name: "bulkdeleterosteredshifts_b_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkdeleterosteredshifts"],
      },
    },
    description: "IDs of the rostered shifts to delete (1 to 30 IDs)",
  },

  {
    displayName: "Organisation ID",
    name: "bulkpublishrosteredshifts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkpublishrosteredshifts"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "IDs",
    name: "bulkpublishrosteredshifts_b_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkpublishrosteredshifts"],
      },
    },
    description: "IDs of the rostered shifts to publish (1 to 30 IDs)",
  },

  {
    displayName: "Organisation ID",
    name: "bulkunpublishrosteredshifts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkunpublishrosteredshifts"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "IDs",
    name: "bulkunpublishrosteredshifts_b_ids",
    type: "json",
    required: true,
    default: "[]",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["bulkunpublishrosteredshifts"],
      },
    },
    description: "IDs of the rostered shifts to unpublish (1 to 30 IDs)",
  },

  {
    displayName: "Organisation ID",
    name: "getrolestags_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrolestags"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_138",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrolestags"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getrolestags_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getrolestags_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getrosteredshift_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshift"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "ID",
    name: "getrosteredshift_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshift"],
      },
    },
    description: "ID of the rostered shift record",
  },

  {
    displayName: "Organisation ID",
    name: "getrosteredshifts_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshifts"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_139",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshifts"],
      },
    },
    options: [
      {
        displayName: "Exclude Shifts Overlapping From Date",
        name: "getrosteredshifts_q_exclude_shifts_overlapping_from_date",
        type: "boolean",
        default: false,
        description:
          "Whether to exclude shifts that overlap with from_date. If this flag is set to true: Retrieve the shift which start time in [from_date, to_date) Otherwise: Retrieve the shift which start time in [from_date - 1, to_date) and end time in (from_date, to_date + 1].",
      },
      {
        displayName: "From Date",
        name: "getrosteredshifts_q_from_date",
        type: "string",
        default: "",
        description:
          "Required. Start date of the range in ISO-8601 format (inclusive).",
      },
      {
        displayName: "Item Per Page",
        name: "getrosteredshifts_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Location IDs",
        name: "getrosteredshifts_q_location_ids",
        type: "json",
        default: "[]",
        description: "Location IDs of the rostered shifts to filter by",
      },
      {
        displayName: "Member IDs",
        name: "getrosteredshifts_q_member_ids",
        type: "json",
        default: "[]",
        description: "Member IDs of the rostered shifts to filter by",
      },
      {
        displayName: "Page Index",
        name: "getrosteredshifts_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Statuses",
        name: "getrosteredshifts_q_statuses",
        type: "json",
        default: "[]",
        description: "Statuses of the rostered shifts to filter by",
      },
      {
        displayName: "To Date",
        name: "getrosteredshifts_q_to_date",
        type: "string",
        default: "",
        description:
          "Required. End date of the range in ISO-8601 format (inclusive).",
      },
      {
        displayName: "Unassigned Shifts Only",
        name: "getrosteredshifts_q_unassigned_shifts_only",
        type: "boolean",
        default: false,
        description: "Whether to return only unassigned shifts",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getrosteredshiftsbulkjobstatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshiftsbulkjobstatus"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Job ID",
    name: "getrosteredshiftsbulkjobstatus_p_job_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshiftsbulkjobstatus"],
      },
    },
    description: "ID of the rostered shift bulk job",
  },

  {
    displayName: "Organisation ID",
    name: "getrosteredshiftscost_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshiftscost"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_140",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getrosteredshiftscost"],
      },
    },
    options: [
      {
        displayName: "End Date",
        name: "getrosteredshiftscost_q_end_date",
        type: "string",
        default: "",
        description:
          "Required. End datetime of the range. Must not be more than 30 days from the start date.",
      },
      {
        displayName: "Location IDs",
        name: "getrosteredshiftscost_q_location_ids",
        type: "json",
        default: "[]",
        description:
          "Location IDs to filter by, applicable only for standalone HR organisations",
      },
      {
        displayName: "Member IDs",
        name: "getrosteredshiftscost_q_member_ids",
        type: "json",
        default: "[]",
        description: "Member IDs to filter by",
      },
      {
        displayName: "Position IDs",
        name: "getrosteredshiftscost_q_position_ids",
        type: "json",
        default: "[]",
        description:
          "Position IDs to filter by, applicable only for Payroll-integrated organisations",
      },
      {
        displayName: "Start Date",
        name: "getrosteredshiftscost_q_start_date",
        type: "string",
        default: "",
        description: "Required. Start datetime of the range.",
      },
      {
        displayName: "Statuses",
        name: "getrosteredshiftscost_q_statuses",
        type: "json",
        default: "[]",
        description: "Statuses to filter by",
      },
      {
        displayName: "Work Site IDs",
        name: "getrosteredshiftscost_q_work_site_ids",
        type: "json",
        default: "[]",
        description:
          "Work site IDs to filter by, applicable only for Payroll-integrated organisations",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updaterosteredshift_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteredshift"],
      },
    },
    description: "ID of the organisation",
  },

  {
    displayName: "ID",
    name: "updaterosteredshift_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteredshift"],
      },
    },
    description: "ID of the rostered shift record",
  },

  {
    displayName: "Update Fields",
    name: "fields_141",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updaterosteredshift"],
      },
    },
    options: [
      {
        displayName: "Breaks",
        name: "updaterosteredshift_b_breaks",
        type: "json",
        default: "{}",
        description:
          "Breaks of the rostered shift. Replaces all existing breaks; omit to keep the existing breaks unchanged. Breaks must not overlap and must be within the shift time.",
      },
      {
        displayName: "Certification IDs",
        name: "updaterosteredshift_b_certification_ids",
        type: "json",
        default: "[]",
        description:
          "IDs of the certifications (licences) required for the rostered shift. Replaces the existing certifications.",
      },
      {
        displayName: "End Date Time",
        name: "updaterosteredshift_b_end_date_time",
        type: "string",
        default: "",
        description:
          "End date time of the rostered shift, in local time at the work location (not converted to UTC). The shift must be shorter than 24 hours.",
      },
      {
        displayName: "Member ID",
        name: "updaterosteredshift_b_member_id",
        type: "string",
        default: "",
        description:
          "ID of the member to assign to the rostered shift. Must be an active member. Cannot be set to null, unassigning a shift is not supported by this endpoint.",
      },
      {
        displayName: "Notes",
        name: "updaterosteredshift_b_notes",
        type: "string",
        default: "",
        description: "Notes for the rostered shift",
      },
      {
        displayName: "Position ID",
        name: "updaterosteredshift_b_position_id",
        type: "string",
        default: "",
        description:
          "ID of the position of the rostered shift (advanced rostering organisations only)",
      },
      {
        displayName: "Role ID",
        name: "updaterosteredshift_b_role_id",
        type: "string",
        default: "",
        description: "ID of the role assigned to the rostered shift",
      },
      {
        displayName: "Start Date Time",
        name: "updaterosteredshift_b_start_date_time",
        type: "string",
        default: "",
        description:
          "Start date time of the rostered shift, in local time at the work location (not converted to UTC)",
      },
      {
        displayName: "Work Site ID",
        name: "updaterosteredshift_b_work_site_id",
        type: "string",
        default: "",
        description:
          "ID of the work site of the rostered shift (advanced rostering organisations only)",
      },
    ],
  },
];
