

export async function SubmitContent(content: object, endPoint: string){
    const httpAddress = 'http://localhost:8080/api/' + endPoint;
    const response = await fetch(
        httpAddress,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({content : content}),
        }
    );
    if(!response.ok) {
        throw new Error('Submission failed');
    }
    return response.text();    // here willl be an error, currently returning text
    // but this will neded to be changed to response.json()
}