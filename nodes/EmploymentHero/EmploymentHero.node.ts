import type {
  IDataObject,
  JsonObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from "n8n-workflow";
import {
  NodeApiError,
  NodeConnectionTypes,
  NodeOperationError,
} from "n8n-workflow";
import { descriptions } from "./descriptions";
import { operations } from "./shared/registry";
import { executeEmploymentHeroOperation } from "./shared/transport";

export class EmploymentHero implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Employment Hero",
    name: "employmentHero",
    icon: {
      light: "file:../../icons/employmentHero.png",
      dark: "file:../../icons/employmentHero.dark.png",
    },
    group: ["input"],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: "Interact with the Employment Hero HR platform API",
    defaults: {
      name: "Employment Hero",
    },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: "employmentHeroOAuth2Api",
        required: true,
      },
    ],
    properties: [...descriptions],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();

    const returnData: INodeExecutionData[] = [];

    for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
      const operation = this.getNodeParameter("operation", itemIndex) as string;

      const spec = operations[operation];

      if (!spec) {
        throw new NodeOperationError(
          this.getNode(),
          `Unknown operation "${operation}".`,
          {
            itemIndex,
          },
        );
      }

      try {
        const response = await executeEmploymentHeroOperation.call(
          this,
          operation,
          spec,
          itemIndex,
        );

        returnData.push({
          json: response as IDataObject,
          pairedItem: { item: itemIndex },
        });
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: { error: (error as Error).message },
            pairedItem: { item: itemIndex },
          });

          continue;
        }

        throw new NodeApiError(this.getNode(), error as JsonObject, {
          itemIndex,
        });
      }
    }

    return [returnData];
  }
}
