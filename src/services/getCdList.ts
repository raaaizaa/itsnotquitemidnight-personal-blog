export async function getCdList(){
    const response = await fetch(
        'http://localhost:8000/api/cds/list'
    );

    return response.json()
}