import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovSwavlambancard implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Swavlambancard',
                name: 'N8nDevApisetuGovSwavlambancard',
                icon: { light: 'file:./apisetu-gov-swavlambancard.svg', dark: 'file:./apisetu-gov-swavlambancard.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Department of Empowerment of Persons with Disabilities issues Unique Disability ID via DigiLocker for beneficiary access.',
                defaults: { name: 'Apisetu Gov Swavlambancard' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovSwavlambancardApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
