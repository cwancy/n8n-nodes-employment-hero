import type { INodeProperties } from "n8n-workflow";

const resource = "employeeCertificationDetail";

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
        name: "Get Employee Certification Details",
        value: "getemployeecertificationdetails",
        action: "Get employee certification details",
      },
      {
        name: "Update Employee Certification",
        value: "updateemployeecertification",
        action: "Update employee certification",
      },
      {
        name: "Upload Employee Certification Files",
        value: "uploademployeecertificationfiles",
        action: "Upload employee certification files",
      },
    ],
    default: "getemployeecertificationdetails",
  },

  {
    displayName: "Organisation ID",
    name: "getemployeecertificationdetails_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeecertificationdetails"],
      },
    },
    description: "The ID of the organisation to retrieve",
  },

  {
    displayName: "Employee ID",
    name: "getemployeecertificationdetails_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeecertificationdetails"],
      },
    },
    description: "The ID of the employee to retrieve",
  },

  {
    displayName: "Filters",
    name: "filters_58",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemployeecertificationdetails"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemployeecertificationdetails_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemployeecertificationdetails_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemployeecertification_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecertification"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateemployeecertification_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecertification"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "ID",
    name: "updateemployeecertification_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecertification"],
      },
    },
    description:
      "The ID of the employee's certification record. Obtain from [Get All Employee Certification Details](#get-employee-certification-details).",
  },

  {
    displayName: "Completion Date",
    name: "updateemployeecertification_b_completion_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecertification"],
      },
    },
    description:
      "The date the employee completed or obtained this certification",
  },

  {
    displayName: "Update Fields",
    name: "fields_59",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemployeecertification"],
      },
    },
    options: [
      {
        displayName: "Certification Number",
        name: "updateemployeecertification_b_certification_number",
        type: "string",
        default: "",
        description:
          "The employee's certificate number. Required when licence.certification_number_allowed is true.",
      },
      {
        displayName: "Documents To Add",
        name: "updateemployeecertification_b_documents_to_add",
        type: "json",
        default: "[]",
        description:
          "File IDs obtained from [Upload Employee Certification Files](#upload-employee-certification-files) to attach as new documents. Both documents_to_keep and documents_to_add are required when licence.supporting_documentation is true, and at least one must be non-empty.",
      },
      {
        displayName: "Documents To Keep",
        name: "updateemployeecertification_b_documents_to_keep",
        type: "json",
        default: "[]",
        description:
          "IDs of existing certification document records to retain. Documents not included in this list will be removed. Both documents_to_keep and documents_to_add are required when licence.supporting_documentation is true, and at least one must be non-empty.",
      },
      {
        displayName: "Driver Details",
        name: "updateemployeecertification_b_driver_details",
        type: "string",
        default: "",
        description:
          "Details of the offences, accidents, or cancellations. Required when driver_problem is true.",
      },
      {
        displayName: "Driver Problem",
        name: "updateemployeecertification_b_driver_problem",
        type: "boolean",
        default: false,
        description:
          "Whether the employee declares previous driving offences, accidents, or licence cancellations. Required when licence.confirm_driving_offenses is true.",
      },
      {
        displayName: "Expiry Date",
        name: "updateemployeecertification_b_expiry_date",
        type: "string",
        default: "",
        description:
          "The date the certification expires. Required when licence.use_expiry_date is true.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploademployeecertificationfiles_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploademployeecertificationfiles"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "uploademployeecertificationfiles_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploademployeecertificationfiles"],
      },
    },
    description: "The ID of the employee to upload documents for",
  },

  {
    displayName: "Files",
    name: "uploademployeecertificationfiles_b_files",
    type: "fixedCollection",
    typeOptions: {
      multipleValues: true,
    },
    placeholder: "Add File",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploademployeecertificationfiles"],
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
      "Files to upload via multipart/form-data. Note: Max 3 files per request, each up to 10 MB. Allowed formats: PDF, JPG, JPEG, PNG, DOC, DOCX.",
  },
];
