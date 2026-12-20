import Queue from "../../src/datastructure/Queue";

describe('test queue', () => {
    test('test empty queue add',()=>{
        let queue = new Queue();
        queue.add(10);

        expect(queue.isEmpty()).toBe(false);
        expect(queue.peek()).toBe(10);
        expect(queue.size).toBe(1);
    });
    test('test queue add',()=>{
        let queue = new Queue();
        queue.add(10);
        queue.add(20);

        expect(queue.isEmpty()).toBe(false);
        expect(queue.peek()).toBe(10);
        expect(queue.size).toBe(2);
    });
    test('test queue add 10 times',()=>{
        let queue = new Queue();
        for(let i=0;i<10;i++) {
            queue.add(i);

        }

        expect(queue.isEmpty()).toBe(false);
        expect(queue.peek()).toBe(0);
        expect(queue.size).toBe(10);
    });
    test('test empty queue remove',()=>{
        let queue = new Queue();
        queue.add(10);


        expect(queue.remove()).toBe(10);
        expect(queue.size).toBe(0);
    });
    test('test queue remove',()=>{
        let queue = new Queue();
        queue.add(10);
        queue.add(20);

        expect(queue.remove()).toBe(10);
        expect(queue.remove()).toBe(20);
        expect(queue.isEmpty()).toBe(true);

        expect(queue.size).toBe(0);
    });
    test('test queue remove 10 times',()=>{
        let queue = new Queue();
        for(let i=0;i<10;i++) {
            queue.add(i);

        }
        for(let i=0;i<10;i++) {
            expect(queue.remove()).toBe(i);
        }
        expect(queue.size).toBe(0);
    });
    test('test queue remove when empty',()=>{
        let queue = new Queue();
        expect(()=>{
               queue.remove()
           }).toThrow('Queue is empty');
    });
});