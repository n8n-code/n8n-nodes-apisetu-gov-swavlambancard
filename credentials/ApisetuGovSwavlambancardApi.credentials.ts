import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovSwavlambancardApi implements ICredentialType {
        name = 'N8nDevApisetuGovSwavlambancardApi';

        displayName = 'Apisetu Gov Swavlambancard API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovSwavlambancard/apisetu-gov-swavlambancard.svg', dark: 'file:../nodes/ApisetuGovSwavlambancard/apisetu-gov-swavlambancard.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/swavlambancard/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/swavlambancard/v3',
                        description: 'The base URL of your Apisetu Gov Swavlambancard API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
