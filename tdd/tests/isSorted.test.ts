import {expect} from "@jest/globals";
import isSorted from "../src/sorting/isSorted";

describe('test isSorted', () => {
    test('test isSorted', () => {
        let arr = [];
        for (let i=0;i<50;i++)
        {
            arr.push(Math.floor(Math.random()*100));
        }
        console.log(arr);
        arr.sort((a, b) => a - b);
        console.log(arr);
        expect(isSorted(arr)).toBe(true);
    })

});