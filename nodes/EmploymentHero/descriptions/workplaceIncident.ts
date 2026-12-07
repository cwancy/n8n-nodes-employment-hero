import type { INodeProperties } from "n8n-workflow";

const resource = "workplaceIncident";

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
        name: "Close Workplace Incident",
        value: "closeworkplaceincident",
        action: "Close workplace incident",
      },
      {
        name: "Create Workplace Incident",
        value: "createworkplaceincident",
        action: "Create workplace incident",
      },
      {
        name: "Delete Workplace Incident",
        value: "deleteworkplaceincident",
        action: "Delete workplace incident",
      },
      {
        name: "Get Workplace Incident",
        value: "getworkplaceincident",
        action: "Get workplace incident",
      },
      {
        name: "List Workplace Incidents",
        value: "listworkplaceincidents",
        action: "List workplace incidents",
      },
      {
        name: "Submit Worksafe Authority Review",
        value: "submitworksafeauthorityreview",
        action: "Submit worksafe authority review",
      },
      {
        name: "Update Workplace Incident",
        value: "updateworkplaceincident",
        action: "Update workplace incident",
      },
      {
        name: "Upload Workplace Incident Files",
        value: "uploadworkplaceincidentfiles",
        action: "Upload workplace incident files",
      },
    ],
    default: "closeworkplaceincident",
  },

  {
    displayName: "Organisation ID",
    name: "closeworkplaceincident_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["closeworkplaceincident"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Incident ID",
    name: "closeworkplaceincident_p_incident_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["closeworkplaceincident"],
      },
    },
    description: "The ID of the workplace incident to close",
  },

  {
    displayName: "Organisation ID",
    name: "createworkplaceincident_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkplaceincident"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Affected Person Type",
    name: "createworkplaceincident_b_affected_person_type",
    type: "options",
    required: true,
    default: "internal_employee",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkplaceincident"],
      },
    },
    options: [
      {
        name: "External Person",
        value: "external_person",
      },
      {
        name: "Internal Contractor",
        value: "internal_contractor",
      },
      {
        name: "Internal Employee",
        value: "internal_employee",
      },
    ],
    description:
      "Whether the affected person is an internal employee, contractor, or external person",
  },

  {
    displayName: "Additional Fields",
    name: "fields_161",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createworkplaceincident"],
      },
    },
    options: [
      {
        displayName: "Custom Field Answers",
        name: "createworkplaceincident_b_custom_field_answers",
        type: "json",
        default: "{}",
        description: "Answers to organisation-defined custom fields",
      },
      {
        displayName: "Date And Time",
        name: "createworkplaceincident_b_date_and_time",
        type: "string",
        default: "",
        description: "Date and time the incident occurred",
      },
      {
        displayName: "Date Of Birth",
        name: "createworkplaceincident_b_date_of_birth",
        type: "string",
        default: "",
        description: "Date of birth of the affected person (YYYY-MM-DD)",
      },
      {
        displayName: "Description",
        name: "createworkplaceincident_b_description",
        type: "string",
        default: "",
        description: "Detailed description of the incident",
      },
      {
        displayName: "File IDs",
        name: "createworkplaceincident_b_file_ids",
        type: "json",
        default: "{}",
        description:
          "UUIDs of files to attach. Returned as short-lived presigned URLs in file_urls.",
      },
      {
        displayName: "Has Treatment",
        name: "createworkplaceincident_b_has_treatment",
        type: "boolean",
        default: false,
        description: "Whether the affected person received medical treatment",
      },
      {
        displayName: "Incident Address",
        name: "createworkplaceincident_b_incident_address",
        type: "string",
        default: "",
        description: "Street address where the incident occurred",
      },
      {
        displayName: "Incident Type",
        name: "createworkplaceincident_b_incident_type",
        type: "options",
        default: "Death",
        options: [
          {
            name: "Death",
            value: "Death",
          },
          {
            name: "Electrocution",
            value: "Electrocution",
          },
          {
            name: "Fire",
            value: "Fire",
          },
          {
            name: "Harassment",
            value: "Harassment",
          },
          {
            name: "Hazard",
            value: "Hazard",
          },
          {
            name: "Illness",
            value: "Illness",
          },
          {
            name: "Injury",
            value: "Injury",
          },
          {
            name: "Near Miss",
            value: "Near Miss",
          },
          {
            name: "Non-Conformance",
            value: "Non-conformance",
          },
          {
            name: "Property/equipment Damage",
            value: "Property/equipment damage",
          },
          {
            name: "Psychosocial Hazard",
            value: "Psychosocial hazard",
          },
          {
            name: "Sexual Harassment",
            value: "Sexual harassment",
          },
        ],
        description:
          'Category of the incident. AU organisations support all values except "Harassment" and "Sexual harassment". UK organisations support all values except "Psychosocial hazard".',
      },
      {
        displayName: "Injured Body Parts",
        name: "createworkplaceincident_b_injured_body_parts",
        type: "string",
        default: "",
        description: "Body parts affected by the injury",
      },
      {
        displayName: "Injury Description",
        name: "createworkplaceincident_b_injury_description",
        type: "string",
        default: "",
        description: "Additional description of the injury",
      },
      {
        displayName: "Is Anonymous",
        name: "createworkplaceincident_b_is_anonymous",
        type: "boolean",
        default: false,
        description: "Whether to submit the incident anonymously",
      },
      {
        displayName: "Location",
        name: "createworkplaceincident_b_location",
        type: "string",
        default: "",
        description: "Location where the incident occurred",
      },
      {
        displayName: "Manager",
        name: "createworkplaceincident_b_manager",
        type: "string",
        default: "",
        description: "Name of the affected person's manager",
      },
      {
        displayName: "Member ID",
        name: "createworkplaceincident_b_member_id",
        type: "string",
        default: "",
        description:
          "UUID of the affected member. Required when affected_person_type is internal_employee or internal_contractor.",
      },
      {
        displayName: "Name",
        name: "createworkplaceincident_b_name",
        type: "string",
        default: "",
        description:
          "Name of the affected person. Required when affected_person_type is external_person.",
      },
      {
        displayName: "Phone Number",
        name: "createworkplaceincident_b_phone_number",
        type: "string",
        default: "",
        description: "Phone number of the affected person",
      },
      {
        displayName: "Position",
        name: "createworkplaceincident_b_position",
        type: "string",
        default: "",
        description: "Job position of the affected person",
      },
      {
        displayName: "State",
        name: "createworkplaceincident_b_state",
        type: "string",
        default: "",
        description: "State or territory where the incident occurred",
      },
      {
        displayName: "Treatment Location",
        name: "createworkplaceincident_b_treatment_location",
        type: "string",
        default: "",
        description: "Location where treatment was received",
      },
      {
        displayName: "Treatment Provider",
        name: "createworkplaceincident_b_treatment_provider",
        type: "string",
        default: "",
        description: "Name of the medical treatment provider",
      },
      {
        displayName: "Witnesses",
        name: "createworkplaceincident_b_witnesses",
        type: "json",
        default: "{}",
        description: "Witnesses to the incident",
      },
      {
        displayName: "Worker Address",
        name: "createworkplaceincident_b_worker_address",
        type: "string",
        default: "",
        description: "Home address of the affected person",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteworkplaceincident_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteworkplaceincident"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Incident ID",
    name: "deleteworkplaceincident_p_incident_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteworkplaceincident"],
      },
    },
    description: "The ID of the workplace incident to permanently delete",
  },

  {
    displayName: "Organisation ID",
    name: "getworkplaceincident_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkplaceincident"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Incident ID",
    name: "getworkplaceincident_p_incident_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getworkplaceincident"],
      },
    },
    description: "The ID of the workplace incident",
  },

  {
    displayName: "Organisation ID",
    name: "listworkplaceincidents_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listworkplaceincidents"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Filters",
    name: "filters_162",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["listworkplaceincidents"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "listworkplaceincidents_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of results per page. Defaults to 20, maximum 100.",
      },
      {
        displayName: "Page Index",
        name: "listworkplaceincidents_q_page_index",
        type: "number",
        default: 0,
        description: "Page number (1-based). Defaults to 1.",
      },
      {
        displayName: "Show Closed Reports",
        name: "listworkplaceincidents_q_show_closed_reports",
        type: "boolean",
        default: false,
        description:
          "Whether to include closed incidents in the results. Defaults to false.",
      },
      {
        displayName: "Show Terminated Members",
        name: "listworkplaceincidents_q_show_terminated_members",
        type: "boolean",
        default: false,
        description:
          "Whether to include incidents for members who have left the organisation. Defaults to false.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "submitworksafeauthorityreview_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["submitworksafeauthorityreview"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Incident ID",
    name: "submitworksafeauthorityreview_p_incident_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["submitworksafeauthorityreview"],
      },
    },
    description: "The ID of the workplace incident to review",
  },

  {
    displayName: "Update Fields",
    name: "fields_163",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["submitworksafeauthorityreview"],
      },
    },
    options: [
      {
        displayName: "Long Term Recurrence Prevention",
        name: "submitworksafeauthorityreview_b_long_term_recurrence_prevention",
        type: "string",
        default: "",
        description: "Long-term actions planned to prevent recurrence",
      },
      {
        displayName: "Notifiable Incident",
        name: "submitworksafeauthorityreview_b_notifiable_incident",
        type: "boolean",
        default: false,
        description:
          "Whether the incident is notifiable to the Worksafe Authority. When true, short_term_recurrence_prevention is required.",
      },
      {
        displayName: "Short Term Recurrence Prevention",
        name: "submitworksafeauthorityreview_b_short_term_recurrence_prevention",
        type: "string",
        default: "",
        description:
          "Short-term actions taken to prevent recurrence. Required when notifiable_incident is true.",
      },
      {
        displayName: "WSA Contact Number",
        name: "submitworksafeauthorityreview_b_wsa_contact_number",
        type: "string",
        default: "",
        description: "Contact number of the Worksafe Authority reviewer",
      },
      {
        displayName: "WSA Email",
        name: "submitworksafeauthorityreview_b_wsa_email",
        type: "string",
        default: "",
        description: "Email address of the Worksafe Authority reviewer",
      },
      {
        displayName: "WSA First Name",
        name: "submitworksafeauthorityreview_b_wsa_first_name",
        type: "string",
        default: "",
        description: "First name of the Worksafe Authority reviewer",
      },
      {
        displayName: "WSA Last Name",
        name: "submitworksafeauthorityreview_b_wsa_last_name",
        type: "string",
        default: "",
        description: "Last name of the Worksafe Authority reviewer",
      },
      {
        displayName: "WSA Position",
        name: "submitworksafeauthorityreview_b_wsa_position",
        type: "string",
        default: "",
        description: "Position of the Worksafe Authority reviewer",
      },
      {
        displayName: "WSA Title",
        name: "submitworksafeauthorityreview_b_wsa_title",
        type: "string",
        default: "",
        description: "Title of the Worksafe Authority reviewer",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateworkplaceincident_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkplaceincident"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Incident ID",
    name: "updateworkplaceincident_p_incident_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkplaceincident"],
      },
    },
    description: "The ID of the workplace incident to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_164",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateworkplaceincident"],
      },
    },
    options: [
      {
        displayName: "Affected Person Type",
        name: "updateworkplaceincident_b_affected_person_type",
        type: "options",
        default: "internal_employee",
        options: [
          {
            name: "External Person",
            value: "external_person",
          },
          {
            name: "Internal Contractor",
            value: "internal_contractor",
          },
          {
            name: "Internal Employee",
            value: "internal_employee",
          },
        ],
        description:
          "Whether the affected person is an internal employee, contractor, or external person",
      },
      {
        displayName: "Custom Field Answers",
        name: "updateworkplaceincident_b_custom_field_answers",
        type: "json",
        default: "{}",
        description: "Answers to organisation-defined custom fields",
      },
      {
        displayName: "Date And Time",
        name: "updateworkplaceincident_b_date_and_time",
        type: "string",
        default: "",
        description: "Date and time the incident occurred",
      },
      {
        displayName: "Date Of Birth",
        name: "updateworkplaceincident_b_date_of_birth",
        type: "string",
        default: "",
        description: "Date of birth of the affected person (YYYY-MM-DD)",
      },
      {
        displayName: "Description",
        name: "updateworkplaceincident_b_description",
        type: "string",
        default: "",
        description: "Detailed description of the incident",
      },
      {
        displayName: "File IDs",
        name: "updateworkplaceincident_b_file_ids",
        type: "json",
        default: "{}",
        description:
          "UUIDs of files to attach. Resolved URLs are merged with file_urls.",
      },
      {
        displayName: "File URLs",
        name: "updateworkplaceincident_b_file_urls",
        type: "json",
        default: "{}",
        description:
          "External file URLs to attach. Merged with URLs resolved from file_ids.",
      },
      {
        displayName: "Has Treatment",
        name: "updateworkplaceincident_b_has_treatment",
        type: "boolean",
        default: false,
        description: "Whether the affected person received medical treatment",
      },
      {
        displayName: "Incident Address",
        name: "updateworkplaceincident_b_incident_address",
        type: "string",
        default: "",
        description: "Street address where the incident occurred",
      },
      {
        displayName: "Incident Type",
        name: "updateworkplaceincident_b_incident_type",
        type: "options",
        default: "Death",
        options: [
          {
            name: "Death",
            value: "Death",
          },
          {
            name: "Electrocution",
            value: "Electrocution",
          },
          {
            name: "Fire",
            value: "Fire",
          },
          {
            name: "Harassment",
            value: "Harassment",
          },
          {
            name: "Hazard",
            value: "Hazard",
          },
          {
            name: "Illness",
            value: "Illness",
          },
          {
            name: "Injury",
            value: "Injury",
          },
          {
            name: "Near Miss",
            value: "Near Miss",
          },
          {
            name: "Non-Conformance",
            value: "Non-conformance",
          },
          {
            name: "Property/equipment Damage",
            value: "Property/equipment damage",
          },
          {
            name: "Psychosocial Hazard",
            value: "Psychosocial hazard",
          },
          {
            name: "Sexual Harassment",
            value: "Sexual harassment",
          },
        ],
        description:
          'Category of the incident. AU organisations support all values except "Harassment" and "Sexual harassment". UK organisations support all values except "Psychosocial hazard".',
      },
      {
        displayName: "Injured Body Parts",
        name: "updateworkplaceincident_b_injured_body_parts",
        type: "string",
        default: "",
        description: "Body parts affected by the injury",
      },
      {
        displayName: "Injury Description",
        name: "updateworkplaceincident_b_injury_description",
        type: "string",
        default: "",
        description: "Additional description of the injury",
      },
      {
        displayName: "Location",
        name: "updateworkplaceincident_b_location",
        type: "string",
        default: "",
        description: "Location where the incident occurred",
      },
      {
        displayName: "Manager",
        name: "updateworkplaceincident_b_manager",
        type: "string",
        default: "",
        description: "Name of the affected person's manager",
      },
      {
        displayName: "Member ID",
        name: "updateworkplaceincident_b_member_id",
        type: "string",
        default: "",
        description:
          "UUID of the affected member. Required when affected_person_type is internal_employee or internal_contractor.",
      },
      {
        displayName: "Name",
        name: "updateworkplaceincident_b_name",
        type: "string",
        default: "",
        description: "Name of the affected person",
      },
      {
        displayName: "Phone Number",
        name: "updateworkplaceincident_b_phone_number",
        type: "string",
        default: "",
        description: "Phone number of the affected person",
      },
      {
        displayName: "Position",
        name: "updateworkplaceincident_b_position",
        type: "string",
        default: "",
        description: "Job position of the affected person",
      },
      {
        displayName: "State",
        name: "updateworkplaceincident_b_state",
        type: "string",
        default: "",
        description: "State or territory where the incident occurred",
      },
      {
        displayName: "Treatment Location",
        name: "updateworkplaceincident_b_treatment_location",
        type: "string",
        default: "",
        description: "Location where treatment was received",
      },
      {
        displayName: "Treatment Provider",
        name: "updateworkplaceincident_b_treatment_provider",
        type: "string",
        default: "",
        description: "Name of the medical treatment provider",
      },
      {
        displayName: "Witnesses",
        name: "updateworkplaceincident_b_witnesses",
        type: "json",
        default: "{}",
        description:
          "Full replacement of all witnesses. Any previously saved witnesses not in this array are permanently removed.",
      },
      {
        displayName: "Worker Address",
        name: "updateworkplaceincident_b_worker_address",
        type: "string",
        default: "",
        description: "Home address of the affected person",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadworkplaceincidentfiles_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadworkplaceincidentfiles"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Files",
    name: "uploadworkplaceincidentfiles_b_files",
    type: "fixedCollection",
    typeOptions: {
      multipleValues: true,
    },
    placeholder: "Add File",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadworkplaceincidentfiles"],
      },
    },
    options: [
      {
        displayName: "File",
        name: "file",
        values: [
          {
            displayName: "Binary Property",
            name: "binaryProperty",
            type: "string",
            default: "data",
            description:
              "Name of the binary property that holds the file to upload",
            required: true,
          },
        ],
      },
    ],
    description:
      "Files to upload via multipart/form-data. Note: Maximum 3 files per request, each up to 10 MB. Allowed formats: JPG, JPEG, PNG, PDF, DOC, DOCX.",
  },
];
