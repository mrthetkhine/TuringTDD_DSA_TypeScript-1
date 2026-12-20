
import isSorted from "../../src/sorting/isSorted";
import insertionSort from "../searching/insertionSort";
import generateRandomArray from "../../src/sorting/generateRandomArray";
import bubbleSort from "../../src/sorting/bubbleSort";

describe('insertion sort', () => {
    test('insertion base empty case', () => {
        let arr:number[] = [];
        insertionSort(arr);
        expect(isSorted(arr)).toEqual(true);
    })
    test('insertion base single elem case', () => {
        let arr:number[] = [10];
        insertionSort(arr);
        expect(isSorted(arr)).toBe(true);
    })
    test('insertion base multiple elem case', () => {
        let arr:number[] = [10,2];
        insertionSort(arr);
        expect(isSorted(arr)).toBe(true);
    })
    test('insertion base multiple elem case', () => {
        let arr:number[] = [10,2,1];

        insertionSort(arr);
        expect(isSorted(arr)).toBe(true);
    })
    test('insertion base multiple elem case', () => {
        let arr:number[] = [1,5,2,10];

        insertionSort(arr);
        expect(isSorted(arr)).toBe(true);
    })
    const testCases=[];
    for (let i=0; i<10;i++)
    {
        testCases.push({
            items: generateRandomArray(100)
        });
    }
    test.each(testCases)('test repeat',({items})=>{
        insertionSort(items);
        expect(isSorted(items)).toEqual(true);
        console.log('repeated sorted ',items);
    });
})