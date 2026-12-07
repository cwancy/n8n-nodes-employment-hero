import type { INodeProperties } from "n8n-workflow";

const resource = "emergencyContact";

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
        name: "Create Emergency Contact",
        value: "createemergencycontact",
        action: "Create emergency contact",
      },
      {
        name: "Delete Emergency Contact",
        value: "deleteemergencycontact",
        action: "Delete emergency contact",
      },
      {
        name: "Get Emergency Contacts V1",
        value: "getemergencycontactsv1",
        action: "Get emergency contacts V1",
      },
      {
        name: "Get Emergency Contacts V2",
        value: "getemergencycontactsv2",
        action: "Get emergency contacts V2",
      },
      {
        name: "Update Emergency Contact",
        value: "updateemergencycontact",
        action: "Update emergency contact",
      },
    ],
    default: "createemergencycontact",
  },

  {
    displayName: "Organisation ID",
    name: "createemergencycontact_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemergencycontact"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "createemergencycontact_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemergencycontact"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Contact Type",
    name: "createemergencycontact_b_contact_type",
    type: "options",
    required: true,
    default: "primary",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemergencycontact"],
      },
    },
    options: [
      {
        name: "Additional",
        value: "additional",
      },
      {
        name: "Primary",
        value: "primary",
      },
      {
        name: "Secondary",
        value: "secondary",
      },
    ],
    description: "The type of the emergency contact",
  },

  {
    displayName: "Additional Fields",
    name: "fields_43",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["createemergencycontact"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "createemergencycontact_b_address",
        type: "string",
        default: "",
        description: "The address of the emergency contact",
      },
      {
        displayName: "After Hours No",
        name: "createemergencycontact_b_after_hours_no",
        type: "string",
        default: "",
        description: "The phone number of the contact after working hours",
      },
      {
        displayName: "After Mobile No",
        name: "createemergencycontact_b_after_mobile_no",
        type: "string",
        default: "",
        description: "The mobile number of the contact after working hours",
      },
      {
        displayName: "Contact Name",
        name: "createemergencycontact_b_contact_name",
        type: "string",
        default: "",
        description: "The name of the emergency contact",
      },
      {
        displayName: "Daytime Contact Number",
        name: "createemergencycontact_b_daytime_contact_number",
        type: "string",
        default: "",
        description: "The phone number of the contact during the daytime",
      },
      {
        displayName: "Relationship",
        name: "createemergencycontact_b_relationship",
        type: "string",
        default: "",
        description: "The relationship between the contact and the employee",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deleteemergencycontact_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemergencycontact"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "deleteemergencycontact_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemergencycontact"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "ID",
    name: "deleteemergencycontact_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deleteemergencycontact"],
      },
    },
    description: "The ID of the emergency contact to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getemergencycontactsv1_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemergencycontactsv1"],
      },
    },
    description: "The Organisation ID to use in the request path",
  },

  {
    displayName: "Employee ID",
    name: "getemergencycontactsv1_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemergencycontactsv1"],
      },
    },
    description: "The Employee ID to use in the request path",
  },

  {
    displayName: "Filters",
    name: "filters_44",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemergencycontactsv1"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemergencycontactsv1_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of results to return per page",
      },
      {
        displayName: "Page Index",
        name: "getemergencycontactsv1_q_page_index",
        type: "number",
        default: 0,
        description: "Page of results to return, starting at 1",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getemergencycontactsv2_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemergencycontactsv2"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "getemergencycontactsv2_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemergencycontactsv2"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "Filters",
    name: "filters_45",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getemergencycontactsv2"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getemergencycontactsv2_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getemergencycontactsv2_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updateemergencycontact_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemergencycontact"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Employee ID",
    name: "updateemergencycontact_p_employee_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemergencycontact"],
      },
    },
    description: "The ID of the employee",
  },

  {
    displayName: "ID",
    name: "updateemergencycontact_p_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemergencycontact"],
      },
    },
    description: "The ID of the emergency contact to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_46",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updateemergencycontact"],
      },
    },
    options: [
      {
        displayName: "Address",
        name: "updateemergencycontact_b_address",
        type: "string",
        default: "",
        description: "The address of the emergency contact",
      },
      {
        displayName: "After Hours No",
        name: "updateemergencycontact_b_after_hours_no",
        type: "string",
        default: "",
        description: "The phone number of the contact after working hours",
      },
      {
        displayName: "After Mobile No",
        name: "updateemergencycontact_b_after_mobile_no",
        type: "string",
        default: "",
        description: "The mobile number of the contact after working hours",
      },
      {
        displayName: "Contact Name",
        name: "updateemergencycontact_b_contact_name",
        type: "string",
        default: "",
        description: "The name of the emergency contact",
      },
      {
        displayName: "Contact Type",
        name: "updateemergencycontact_b_contact_type",
        type: "options",
        default: "primary",
        options: [
          {
            name: "Additional",
            value: "additional",
          },
          {
            name: "Primary",
            value: "primary",
          },
          {
            name: "Secondary",
            value: "secondary",
          },
        ],
        description: "The type of the emergency contact",
      },
      {
        displayName: "Daytime Contact Number",
        name: "updateemergencycontact_b_daytime_contact_number",
        type: "string",
        default: "",
        description: "The phone number of the contact during the daytime",
      },
      {
        displayName: "Relationship",
        name: "updateemergencycontact_b_relationship",
        type: "string",
        default: "",
        description: "The relationship between the contact and the employee",
      },
    ],
  },
];
