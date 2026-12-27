import {LinkedList} from "../../src/datastructure/LinkedList";

describe("linkedlist", () => {
    test('empty case', () => {
        let list = new LinkedList();
        list.append(100);


        expect(list.first?.value).toBe(100);
        expect(list.first?.next).toBeUndefined();
    })
    test('multiple case', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);


        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(100);
        expect(iterator.next().value?.value).toBe(200);

    })
    test('multiple case 10 items', () => {
        let list = new LinkedList();
        for (let i = 0; i < 10; i++)
        {
            list.append(i);
        }
        let iterator = list.iterator();
        for (let i = 0; i < 10; i++)
        {
            expect(iterator.next().value?.value).toBe(i);
        }


    })
    test('prepend empty case', () => {
        let list = new LinkedList();
        list.prepend(100);

        let iterator = list.iterator();
        expect(iterator.next().value?.value).toBe(100);
    })
    test('prepend many case', () => {
        let list = new LinkedList();
        list.prepend(100);
        list.prepend(200);

        let iterator = list.iterator();
        expect(iterator.next().value?.value).toBe(200);
        expect(iterator.next().value?.value).toBe(100);
    })
    test('prepend 10 case', () => {
        let list = new LinkedList();
        for (let i = 0; i < 10; i++)
        {
            list.prepend(i);
        }


        let iterator = list.iterator();
        for (let i = 9; i >= 0; i--)
        {
            expect(iterator.next().value?.value).toBe(i);
        }

    });
    test('search empty case', () => {
        let list = new LinkedList();
        list.append(100);
        let node = list.search(100);
        expect(node?.value).toBe(100);
    })
    test('search many case', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);
        list.append(300);


        expect(list.search(100)?.value).toBe(100);
        expect(list.search(200)?.value).toBe(200);
        expect(list.search(300)?.value).toBe(300);
        expect(list.search(400)?.value).toBeUndefined();

    })
    test('search empty case', () => {
        let list = new LinkedList();
        list.append(100);
        let node = list.search(100);
        expect(node?.value).toBe(100);
    });

    test('test delete first 1 case', () => {
        let list = new LinkedList();
        list.append(100);

        list.delete(100);
        expect(list.first).toBeUndefined();
    })
    test('test delete first many case', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);
        list.append(300);

        list.delete(100);
        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(200);
        expect(iterator.next().value?.value).toBe(300);
    })
    test('test delete last many case', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);
        list.append(300);

        list.delete(300);
        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(100);
        expect(iterator.next().value?.value).toBe(200);

        let last = list.last;
        expect(last?.value).toBe(200);
    });
    test('test delete middle many case', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);
        list.append(300);

        list.delete(200);
        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(100);
        expect(iterator.next().value?.value).toBe(300);

        let last = list.last;
        expect(list?.first?.value).toBe(100);
        expect(last?.value).toBe(300);
    });
    test('test delete middle many case time', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);
        list.append(300);
        list.append(400);

        list.delete(200);
        list.delete(400);
        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(100);
        expect(iterator.next().value?.value).toBe(300);

    })
    test('test delete middle many case time', () => {
        let list = new LinkedList();
        list.append(100);
        list.append(200);
        list.append(300);
        list.append(400);
        list.prepend(500);

        list.delete(200);
        list.delete(400);
        list.delete(500);
        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(100);
        expect(iterator.next().value?.value).toBe(300);

    })
})