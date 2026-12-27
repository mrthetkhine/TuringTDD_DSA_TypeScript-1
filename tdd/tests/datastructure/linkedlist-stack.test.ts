import LinkedListStack from "../../src/datastructure/LinkedListStack";


describe('linkedlist as stack', () => {
    test('test push & pop',()=>{
        let stack = new LinkedListStack();
        stack.push(10);
        stack.push(20);

        expect(stack.pop()).toBe(20);
        expect(stack.pop()).toBe(10);
    });

})