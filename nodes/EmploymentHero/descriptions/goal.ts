import type { INodeProperties } from "n8n-workflow";

const resource = "goal";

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
        name: "Create Goal",
        value: "creategoal",
        action: "Create goal",
      },
      {
        name: "Create Goal Key Result",
        value: "creategoalkeyresult",
        action: "Create goal key result",
      },
      {
        name: "Delete Goal",
        value: "deletegoal",
        action: "Delete goal",
      },
      {
        name: "Delete Goal Key Result",
        value: "deletegoalkeyresult",
        action: "Delete goal key result",
      },
      {
        name: "Get Goal",
        value: "getgoal",
        action: "Get goal",
      },
      {
        name: "Get Goal Comments",
        value: "getgoalcomments",
        action: "Get goal comments",
      },
      {
        name: "Get Goal Key Result",
        value: "getgoalkeyresult",
        action: "Get goal key result",
      },
      {
        name: "Get Goal Key Results",
        value: "getgoalkeyresults",
        action: "Get goal key results",
      },
      {
        name: "Get Goals",
        value: "getgoals",
        action: "Get goals",
      },
      {
        name: "Update Goal",
        value: "updategoal",
        action: "Update goal",
      },
      {
        name: "Update Goal Archive Status",
        value: "updategoalarchivestatus",
        action: "Update goal archive status",
      },
      {
        name: "Update Goal Health Status",
        value: "updategoalhealthstatus",
        action: "Update goal health status",
      },
      {
        name: "Update Goal Key Result",
        value: "updategoalkeyresult",
        action: "Update goal key result",
      },
      {
        name: "Update Key Result Archive Status",
        value: "updatekeyresultarchivestatus",
        action: "Update key result archive status",
      },
      {
        name: "Update Key Result Health Status",
        value: "updatekeyresulthealthstatus",
        action: "Update key result health status",
      },
      {
        name: "Upload Goal Files",
        value: "uploadgoalfiles",
        action: "Upload goal files",
      },
    ],
    default: "creategoal",
  },

  {
    displayName: "Organisation ID",
    name: "creategoal_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoal"],
      },
    },
    description: "The UUID of the organisation to create the goal in",
  },

  {
    displayName: "Name",
    name: "creategoal_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoal"],
      },
    },
    description: "The title of the goal (max 255 characters)",
  },

  {
    displayName: "Goal Type",
    name: "creategoal_b_goal_type",
    type: "options",
    required: true,
    default: "company",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoal"],
      },
    },
    options: [
      {
        name: "Company",
        value: "company",
      },
      {
        name: "Group",
        value: "group",
      },
      {
        name: "Individual",
        value: "individual",
      },
    ],
    description: "The type of the goal",
  },

  {
    displayName: "Owner ID",
    name: "creategoal_b_owner_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoal"],
      },
    },
    description: "The UUID of the employee who owns this goal",
  },

  {
    displayName: "Due Date",
    name: "creategoal_b_due_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoal"],
      },
    },
    description:
      "The due date of the goal in ISO 8601 format (YYYY-MM-DD). Must be a future date.",
  },

  {
    displayName: "Additional Fields",
    name: "fields_82",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoal"],
      },
    },
    options: [
      {
        displayName: "Attachment IDs",
        name: "creategoal_b_attachment_ids",
        type: "json",
        default: "[]",
        description:
          "An array of file IDs to attach to this goal. IDs are obtained from the [Upload a File](#upload-goal-files) endpoint.",
      },
      {
        displayName: "Description",
        name: "creategoal_b_description",
        type: "string",
        default: "",
        description:
          "A longer description providing context or explanation for the goal",
      },
      {
        displayName: "Feed To Parent",
        name: "creategoal_b_feed_to_parent",
        type: "boolean",
        default: false,
        description:
          "Whether to when true, this goal's progress rolls up into the parent goal's progress calculation. Ignored if parent_id is not set. Default: false.",
      },
      {
        displayName: "Group ID",
        name: "creategoal_b_group_id",
        type: "string",
        default: "",
        description:
          "The UUID of the group to associate with this goal. Required when goal_type=group.",
      },
      {
        displayName: "Parent ID",
        name: "creategoal_b_parent_id",
        type: "string",
        default: "",
        description: "The UUID of an existing goal to align this goal to",
      },
      {
        displayName: "Visibility Type",
        name: "creategoal_b_visibility_type",
        type: "options",
        default: "everyone",
        options: [
          {
            name: "Everyone",
            value: "everyone",
          },
          {
            name: "Groups",
            value: "groups",
          },
          {
            name: "Participants",
            value: "participants",
          },
        ],
        description: "Who can see the goal",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "creategoalkeyresult_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "creategoalkeyresult_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description: "The UUID of the goal to create the key result under",
  },

  {
    displayName: "Name",
    name: "creategoalkeyresult_b_name",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description: "The name of the key result",
  },

  {
    displayName: "Unit",
    name: "creategoalkeyresult_b_unit",
    type: "options",
    required: true,
    default: "numerical",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    options: [
      {
        name: "Complete",
        value: "complete",
      },
      {
        name: "Monetary",
        value: "monetary",
      },
      {
        name: "Numerical",
        value: "numerical",
      },
      {
        name: "Percentage",
        value: "percentage",
      },
    ],
    description:
      "The unit type used to measure progress. Determines how start_value, target_value, and check-in values are interpreted.",
  },

  {
    displayName: "Start Value",
    name: "creategoalkeyresult_b_start_value",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description:
      "The starting value of the key result. Must differ from target_value.",
  },

  {
    displayName: "Target Value",
    name: "creategoalkeyresult_b_target_value",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description: "The target value to achieve. Must differ from start_value.",
  },

  {
    displayName: "Due Date",
    name: "creategoalkeyresult_b_due_date",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description:
      "The due date of the key result in ISO 8601 format (YYYY-MM-DD). Must be a future date, and cannot be after the due date of the parent goal.",
  },

  {
    displayName: "Owner ID",
    name: "creategoalkeyresult_b_owner_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    description: "The UUID of the employee who owns this key result",
  },

  {
    displayName: "Additional Fields",
    name: "fields_83",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["creategoalkeyresult"],
      },
    },
    options: [
      {
        displayName: "Collaborators",
        name: "creategoalkeyresult_b_collaborators",
        type: "json",
        default: "[]",
        description: "The UUIDs of employees collaborating on this key result",
      },
      {
        displayName: "Description",
        name: "creategoalkeyresult_b_description",
        type: "string",
        default: "",
        description:
          "A longer description providing context for the key result",
      },
      {
        displayName: "Sub Unit",
        name: "creategoalkeyresult_b_sub_unit",
        type: "string",
        default: "",
        description:
          "The ISO currency code (e.g. AUD, USD) used to display the value. Required when unit is monetary.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "deletegoal_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegoal"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "deletegoal_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegoal"],
      },
    },
    description: "The UUID of the goal to delete",
  },

  {
    displayName: "Organisation ID",
    name: "deletegoalkeyresult_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegoalkeyresult"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "deletegoalkeyresult_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegoalkeyresult"],
      },
    },
    description: "The UUID of the goal the key result belongs to",
  },

  {
    displayName: "Key Result ID",
    name: "deletegoalkeyresult_p_key_result_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["deletegoalkeyresult"],
      },
    },
    description: "The UUID of the key result to delete",
  },

  {
    displayName: "Organisation ID",
    name: "getgoal_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoal"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "getgoal_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoal"],
      },
    },
    description: "The UUID of the goal to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getgoalcomments_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalcomments"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "getgoalcomments_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalcomments"],
      },
    },
    description: "The UUID of the goal to retrieve comments for",
  },

  {
    displayName: "Filters",
    name: "filters_84",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalcomments"],
      },
    },
    options: [
      {
        displayName: "Item Per Page",
        name: "getgoalcomments_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getgoalcomments_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getgoalkeyresult_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalkeyresult"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "getgoalkeyresult_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalkeyresult"],
      },
    },
    description: "The UUID of the goal the key result belongs to",
  },

  {
    displayName: "Key Result ID",
    name: "getgoalkeyresult_p_key_result_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalkeyresult"],
      },
    },
    description: "The UUID of the key result to retrieve",
  },

  {
    displayName: "Organisation ID",
    name: "getgoalkeyresults_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalkeyresults"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "getgoalkeyresults_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalkeyresults"],
      },
    },
    description: "The UUID of the goal to retrieve key results for",
  },

  {
    displayName: "Filters",
    name: "filters_85",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoalkeyresults"],
      },
    },
    options: [
      {
        displayName: "Health Status",
        name: "getgoalkeyresults_q_health_status",
        type: "options",
        default: "on_track",
        options: [
          {
            name: "Making Progress",
            value: "making_progress",
          },
          {
            name: "Off Track",
            value: "off_track",
          },
          {
            name: "On Track",
            value: "on_track",
          },
        ],
        description: "Filter by health status",
      },
      {
        displayName: "Item Per Page",
        name: "getgoalkeyresults_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Page Index",
        name: "getgoalkeyresults_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Status",
        name: "getgoalkeyresults_q_status",
        type: "options",
        default: "active",
        options: [
          {
            name: "Active",
            value: "active",
          },
          {
            name: "Archived",
            value: "archived",
          },
        ],
        description: "Filter key results by status",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "getgoals_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoals"],
      },
    },
    description: "The UUID of the organisation to retrieve goals for",
  },

  {
    displayName: "Filters",
    name: "filters_86",
    type: "collection",
    placeholder: "Add Filter",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["getgoals"],
      },
    },
    options: [
      {
        displayName: "Goal Type",
        name: "getgoals_q_goal_type",
        type: "options",
        default: "company",
        options: [
          {
            name: "Company",
            value: "company",
          },
          {
            name: "Group",
            value: "group",
          },
          {
            name: "Individual",
            value: "individual",
          },
        ],
        description: "Filter by goal type",
      },
      {
        displayName: "Group ID",
        name: "getgoals_q_group_id",
        type: "string",
        default: "",
        description:
          "Filter by the UUID of the group (team) associated with the goal. Only relevant for goal_type=group.",
      },
      {
        displayName: "Health Status",
        name: "getgoals_q_health_status",
        type: "options",
        default: "on_track",
        options: [
          {
            name: "Making Progress",
            value: "making_progress",
          },
          {
            name: "Off Track",
            value: "off_track",
          },
          {
            name: "On Track",
            value: "on_track",
          },
        ],
        description: "Filter by health status",
      },
      {
        displayName: "Item Per Page",
        name: "getgoals_q_item_per_page",
        type: "number",
        default: 0,
        description: "Number of items per page (Default: 20, Max: 100)",
      },
      {
        displayName: "Owner ID",
        name: "getgoals_q_owner_id",
        type: "string",
        default: "",
        description: "Filter by the UUID of the goal owner",
      },
      {
        displayName: "Page Index",
        name: "getgoals_q_page_index",
        type: "number",
        default: 0,
        description: "Current page index (Default: 1, Min: 1)",
      },
      {
        displayName: "Status",
        name: "getgoals_q_status",
        type: "options",
        default: "active",
        options: [
          {
            name: "Active",
            value: "active",
          },
          {
            name: "Archived",
            value: "archived",
          },
        ],
        description: "Filter goals by status",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updategoal_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoal"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "updategoal_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoal"],
      },
    },
    description: "The UUID of the goal to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_87",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoal"],
      },
    },
    options: [
      {
        displayName: "Attachment IDs",
        name: "updategoal_b_attachment_ids",
        type: "json",
        default: "[]",
        description:
          "The complete set of file UUIDs to attach to the goal. Replaces the existing attachment set, any attachment not included is removed. Pass an empty array ([]) to remove all attachments. Omit this field entirely to leave attachments unchanged.",
      },
      {
        displayName: "Description",
        name: "updategoal_b_description",
        type: "string",
        default: "",
        description: "The description of the goal",
      },
      {
        displayName: "Due Date",
        name: "updategoal_b_due_date",
        type: "string",
        default: "",
        description:
          "The due date of the goal in ISO 8601 format (YYYY-MM-DD). Must not be earlier than the due date of any key result on this goal.",
      },
      {
        displayName: "Feed To Parent",
        name: "updategoal_b_feed_to_parent",
        type: "boolean",
        default: false,
        description:
          "Whether progress on this goal feeds into the parent goal's progress",
      },
      {
        displayName: "Goal Type",
        name: "updategoal_b_goal_type",
        type: "options",
        default: "company",
        options: [
          {
            name: "Company",
            value: "company",
          },
          {
            name: "Group",
            value: "group",
          },
          {
            name: "Individual",
            value: "individual",
          },
        ],
        description: "The type of the goal",
      },
      {
        displayName: "Group ID",
        name: "updategoal_b_group_id",
        type: "string",
        default: "",
        description:
          "The UUID of the group to associate with this goal. Only takes effect when goal_type is (or is already) group. Returns 404 if the group is not found in the organisation.",
      },
      {
        displayName: "Name",
        name: "updategoal_b_name",
        type: "string",
        default: "",
        description: "The name of the goal. Cannot be blank if provided.",
      },
      {
        displayName: "Owner ID",
        name: "updategoal_b_owner_id",
        type: "string",
        default: "",
        description:
          "The UUID of the member to set as the goal owner. Must be a member of the organisation; returns 404 if not found.",
      },
      {
        displayName: "Parent ID",
        name: "updategoal_b_parent_id",
        type: "string",
        default: "",
        description:
          "The UUID of the goal to align this goal under. Must be a visible goal within the organisation; returns 404 if not found or not accessible.",
      },
      {
        displayName: "Visibility Type",
        name: "updategoal_b_visibility_type",
        type: "options",
        default: "everyone",
        options: [
          {
            name: "Everyone",
            value: "everyone",
          },
          {
            name: "Groups",
            value: "groups",
          },
          {
            name: "Participants",
            value: "participants",
          },
        ],
        description:
          "Who can see the goal. everyone is visible to all organisation members; participants is visible only to the owner and key result collaborators; groups is visible only to members of the associated group (only valid for goal_type=group).",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updategoalarchivestatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalarchivestatus"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "updategoalarchivestatus_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalarchivestatus"],
      },
    },
    description: "The UUID of the goal to archive or unarchive",
  },

  {
    displayName: "Status",
    name: "updategoalarchivestatus_b_status",
    type: "options",
    required: true,
    default: "active",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalarchivestatus"],
      },
    },
    options: [
      {
        name: "Active",
        value: "active",
      },
      {
        name: "Archived",
        value: "archived",
      },
    ],
    description:
      "The desired archive state of the goal. Use archived to archive the goal, or active to unarchive it.",
  },

  {
    displayName: "Update Fields",
    name: "fields_88",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalarchivestatus"],
      },
    },
    options: [
      {
        displayName: "Reason",
        name: "updategoalarchivestatus_b_reason",
        type: "string",
        default: "",
        description:
          "An optional reason for archiving the goal. When provided, the reason is recorded as a comment on the goal. Ignored when status is active.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updategoalhealthstatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalhealthstatus"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "updategoalhealthstatus_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalhealthstatus"],
      },
    },
    description: "The UUID of the goal to check in on",
  },

  {
    displayName: "Health Status",
    name: "updategoalhealthstatus_b_health_status",
    type: "options",
    required: true,
    default: "on_track",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalhealthstatus"],
      },
    },
    options: [
      {
        name: "Making Progress",
        value: "making_progress",
      },
      {
        name: "Off Track",
        value: "off_track",
      },
      {
        name: "On Track",
        value: "on_track",
      },
    ],
    description:
      "The health status to record for this check-in. Allowed values: on_track, making_progress, off_track.",
  },

  {
    displayName: "Update Fields",
    name: "fields_89",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalhealthstatus"],
      },
    },
    options: [
      {
        displayName: "Comment",
        name: "updategoalhealthstatus_b_comment",
        type: "string",
        default: "",
        description:
          "An optional comment to include with the check-in. Maximum 5,000 characters.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updategoalkeyresult_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalkeyresult"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "updategoalkeyresult_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalkeyresult"],
      },
    },
    description: "The UUID of the goal the key result belongs to",
  },

  {
    displayName: "Key Result ID",
    name: "updategoalkeyresult_p_key_result_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalkeyresult"],
      },
    },
    description: "The UUID of the key result to update",
  },

  {
    displayName: "Update Fields",
    name: "fields_90",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updategoalkeyresult"],
      },
    },
    options: [
      {
        displayName: "Collaborators",
        name: "updategoalkeyresult_b_collaborators",
        type: "json",
        default: "[]",
        description:
          "The UUIDs of employees collaborating on this key result. This is a full replacement of the existing collaborators list.",
      },
      {
        displayName: "Current Value",
        name: "updategoalkeyresult_b_current_value",
        type: "number",
        default: 0,
        description:
          "Not updatable via this endpoint, use the check-in flow to record progress. Including this field returns a 422 error.",
      },
      {
        displayName: "Description",
        name: "updategoalkeyresult_b_description",
        type: "string",
        default: "",
        description:
          "A longer description providing context for the key result",
      },
      {
        displayName: "Due Date",
        name: "updategoalkeyresult_b_due_date",
        type: "string",
        default: "",
        description:
          "The due date of the key result in ISO 8601 format (YYYY-MM-DD). Must be a future date, and cannot be after the due date of the parent goal.",
      },
      {
        displayName: "Name",
        name: "updategoalkeyresult_b_name",
        type: "string",
        default: "",
        description: "The name of the key result",
      },
      {
        displayName: "Owner ID",
        name: "updategoalkeyresult_b_owner_id",
        type: "string",
        default: "",
        description: "The UUID of the employee who owns this key result",
      },
      {
        displayName: "Start Value",
        name: "updategoalkeyresult_b_start_value",
        type: "number",
        default: 0,
        description:
          "The starting value of the key result. Must differ from the effective target_value.",
      },
      {
        displayName: "Sub Unit",
        name: "updategoalkeyresult_b_sub_unit",
        type: "string",
        default: "",
        description:
          "The ISO currency code (e.g. AUD, USD) used to display the value",
      },
      {
        displayName: "Target Value",
        name: "updategoalkeyresult_b_target_value",
        type: "number",
        default: 0,
        description:
          "The target value to achieve. Must differ from the effective start_value.",
      },
      {
        displayName: "Unit",
        name: "updategoalkeyresult_b_unit",
        type: "options",
        default: "numerical",
        options: [
          {
            name: "Complete",
            value: "complete",
          },
          {
            name: "Monetary",
            value: "monetary",
          },
          {
            name: "Numerical",
            value: "numerical",
          },
          {
            name: "Percentage",
            value: "percentage",
          },
        ],
        description:
          "The unit type used to measure progress. Determines how start_value, target_value, and check-in values are interpreted.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "updatekeyresultarchivestatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresultarchivestatus"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "updatekeyresultarchivestatus_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresultarchivestatus"],
      },
    },
    description: "The UUID of the goal the key result belongs to",
  },

  {
    displayName: "Key Result ID",
    name: "updatekeyresultarchivestatus_p_key_result_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresultarchivestatus"],
      },
    },
    description: "The UUID of the key result to archive or unarchive",
  },

  {
    displayName: "Status",
    name: "updatekeyresultarchivestatus_b_status",
    type: "options",
    required: true,
    default: "active",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresultarchivestatus"],
      },
    },
    options: [
      {
        name: "Active",
        value: "active",
      },
      {
        name: "Archived",
        value: "archived",
      },
    ],
    description:
      "The desired archive state of the key result. Use archived to archive the key result, or active to unarchive it.",
  },

  {
    displayName: "Organisation ID",
    name: "updatekeyresulthealthstatus_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresulthealthstatus"],
      },
    },
    description: "The UUID of the organisation the goal belongs to",
  },

  {
    displayName: "Goal ID",
    name: "updatekeyresulthealthstatus_p_goal_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresulthealthstatus"],
      },
    },
    description: "The UUID of the goal the key result belongs to",
  },

  {
    displayName: "Key Result ID",
    name: "updatekeyresulthealthstatus_p_key_result_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresulthealthstatus"],
      },
    },
    description: "The UUID of the key result to check in on",
  },

  {
    displayName: "Current Value",
    name: "updatekeyresulthealthstatus_b_current_value",
    type: "number",
    required: true,
    default: 0,
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresulthealthstatus"],
      },
    },
    description:
      "The new current value for the key result. For key results using the complete unit type, only 0 or 1 is accepted.",
  },

  {
    displayName: "Health Status",
    name: "updatekeyresulthealthstatus_b_health_status",
    type: "options",
    required: true,
    default: "on_track",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresulthealthstatus"],
      },
    },
    options: [
      {
        name: "Making Progress",
        value: "making_progress",
      },
      {
        name: "Off Track",
        value: "off_track",
      },
      {
        name: "On Track",
        value: "on_track",
      },
    ],
    description:
      "The health status to record for this check-in. Allowed values: on_track, making_progress, off_track.",
  },

  {
    displayName: "Update Fields",
    name: "fields_91",
    type: "collection",
    placeholder: "Add Field",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["updatekeyresulthealthstatus"],
      },
    },
    options: [
      {
        displayName: "Comment",
        name: "updatekeyresulthealthstatus_b_comment",
        type: "string",
        default: "",
        description:
          "An optional comment to include with the check-in. Maximum 5,000 characters.",
      },
    ],
  },

  {
    displayName: "Organisation ID",
    name: "uploadgoalfiles_p_organisation_id",
    type: "string",
    required: true,
    default: "",
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadgoalfiles"],
      },
    },
    description: "The ID of the organisation",
  },

  {
    displayName: "Files",
    name: "uploadgoalfiles_b_files",
    type: "fixedCollection",
    typeOptions: {
      multipleValues: true,
    },
    placeholder: "Add File",
    default: {},
    displayOptions: {
      show: {
        resource: [resource],
        operation: ["uploadgoalfiles"],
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
