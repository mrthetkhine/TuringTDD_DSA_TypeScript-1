import isSorted from "../../src/sorting/isSorted";
import bubbleSort from "../../src/sorting/bubbleSort";
import generateRandomArray from "../../src/sorting/generateRandomArray";


describe('bubbleSort', () => {
    test('bubbleSort base case', () => {
        let arr:number[] = [];
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })
    test('bubbleSort base case single ele', () => {
        let arr:number[] = [10];
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })
    test('bubbleSort base case multiple ele', () => {
        let arr:number[] = [10,2];
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })
    test('bubbleSort base case multiple element 4', () => {
        let arr:number[] = [10,-1,5,2];
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })
    test('bubbleSort test with random array', () => {
        let arr:number[] = generateRandomArray(50);
        bubbleSort(arr);
        expect(isSorted(arr)).toEqual(true);
    });
    const testCases=[];
    for (let i=0; i<10;i++)
    {
        testCases.push({
            items: generateRandomArray(100)
        });
    }
    test.each(testCases)('test repeat',({items})=>{
        bubbleSort(items);
        expect(isSorted(items)).toEqual(true);
        console.log('repeated sorted ',items);
    });
})