export default function generateRandomArray(size:number)
{
    let arr = [];
    for (let i=0;i<size;i++)
    {
        arr.push(Math.floor(Math.random()*100-50));
    }
    return arr;
}