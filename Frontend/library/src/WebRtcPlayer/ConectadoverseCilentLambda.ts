import { LambdaClient, InvokeCommand, InvocationType } from "@aws-sdk/client-lambda";

// Initialization: The SDK finds your EC2 Role credentials automatically
const lambdaClient = new LambdaClient({ 
    region: "us-east-1",
    logger: console
});

export interface ConectadoverseClientPayload {
    streamID: string;
}

export interface CreateConectadoverseClientResponse {
    statusCode: number;
    body: {
        message: string;
        taskArn: string;
        stream: string;
        status: string
    }
}

export interface CheckConectadoverseClientStatusResponse {
    statusCode: number;
    body: {
        status: string;
    }
}

export async function createConectadoverseClient(data: ConectadoverseClientPayload): Promise<CreateConectadoverseClientResponse> {
    const command = new InvokeCommand({
        FunctionName: "CreateConectadoverseClient", // or Full ARN
        InvocationType: InvocationType.RequestResponse, // Synchronous
        Payload: JSON.stringify(data),
    });

    try {
        const response = await lambdaClient.send(command);
        
        // Response payload is a Uint8Array in v3, so we decode it
        const asciiDecoder = new TextDecoder("utf-8");
        const result: CreateConectadoverseClientResponse = JSON.parse(asciiDecoder.decode(response.Payload));
        
        console.log("Lambda Response:", result);
        return result
    } catch (err) {
        console.error("Error invoking Lambda:", err);
        return null
    }
}

export async function checkConectadoverseClientStatus(data: ConectadoverseClientPayload): Promise<CheckConectadoverseClientStatusResponse> {
    const command = new InvokeCommand({
        FunctionName: "CheckConectadoverseClientStatus", // or Full ARN
        InvocationType: InvocationType.RequestResponse, // Synchronous
        Payload: JSON.stringify(data),
    });

    try {
        const response = await lambdaClient.send(command);
        
        // Response payload is a Uint8Array in v3, so we decode it
        const asciiDecoder = new TextDecoder("utf-8");
        const result: CheckConectadoverseClientStatusResponse = JSON.parse(asciiDecoder.decode(response.Payload));
        
        console.log("Lambda Response:", result);
        return result
    } catch (err) {
        console.error("Error invoking Lambda:", err);
        return null
    }
}
