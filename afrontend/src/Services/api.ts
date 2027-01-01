

export async function SubmitContent(content: string){
    const response = await fetch(
        'http://localhost:8080/api/submit',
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