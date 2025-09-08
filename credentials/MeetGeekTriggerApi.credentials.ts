import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MeetGeekTriggerApi implements ICredentialType {
	name = 'meetGeekTriggerApi';
	displayName = 'MeetGeek Trigger API';
	documentationUrl = 'https://docs.meetgeek.ai/getting-started/introduction';
	properties: INodeProperties[] = [
		{
			displayName: 'N8N Token',
			name: 'token',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Generate your token by going to [Integrations](https://app.meetgeek.ai/integrations) -> n8n API Card',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'N8N-TOKEN': '={{$credentials.token}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://app.meetgeek.ai/integrations',
			url: '/n8n/connect',
			headers: {
				'N8N-TOKEN': '={{$credentials.token}}',
			},
			method: 'GET',
		},
	};
}