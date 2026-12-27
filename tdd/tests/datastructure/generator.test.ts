import Range from "../../src/datastructure/Range";

describe('Test generator', () => {
    test('test range',()=>{
       let range = new Range(1,5).iterator();
       expect(range.next().value).toBe(1);
       expect(range.next().value).toBe(2);
       expect(range.next().value).toBe(3);
       expect(range.next().value).toBe(4);
    });
})