import DoublyLinkedList from "../../src/datastructure/DoublyLinkedList";
import {LinkedList} from "../../src/datastructure/LinkedList";

describe('Test doubly linked list',()=>{
   test('test append on empty list',()=>{
       let list = new DoublyLinkedList();
       list.append(10);

       expect(list.first?.value).toBe(10);
       expect(list.last?.value).toBe(10);
       expect(list.first?.next).toBeUndefined();
       expect(list.first?.previous).toBeUndefined();
   });
    test('test append on no empty list',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);

        //[10]->[20]
        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(20);

       let rIterator = list.reverseIterator();

        expect(rIterator.next().value?.value).toBe(20);
        expect(rIterator.next().value?.value).toBe(10);
    })
    test('test append on no empty list many time',()=>{
        let list = new DoublyLinkedList();
        for (let i=0;i<10;i++)
        {
            list.append(i);
        }

        //[10]->[20]
        let iterator = list.iterator();
        for (let i=0;i<10;i++)
        {
            expect(iterator.next().value?.value).toBe(i);
        }

        let rIterator = list.reverseIterator();
        for (let i=9;i>=0;i--)
        {
            expect(rIterator.next().value?.value).toBe(i);
        }

    })
    test('test prepend on empty list',()=>{
        let list = new DoublyLinkedList();
        list.prepend(10);

        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(10);
        expect(list.first?.next).toBeUndefined();
        expect(list.first?.previous).toBeUndefined();
    });
    test('test prepend on many list',()=>{
        let list = new DoublyLinkedList();
        list.prepend(10);
        list.prepend(20);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(20);
        expect(iterator.next().value?.value).toBe(10);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(20);

    });
    test('test prepend many item',()=>{
        let list = new DoublyLinkedList();
        for (let i=0;i<10;i++)
        {
            list.prepend(i);
        }

        let iterator = list.iterator();

        for (let i=9;i>=0;i--)
        {
            expect(iterator.next().value?.value).toBe(i);
        }
        iterator = list.reverseIterator();

        for (let i=0;i<10;i++)
        {
            expect(iterator.next().value?.value).toBe(i);
        }

    });
    test('search many case', () => {
        let list = new DoublyLinkedList();
        list.append(100);
        list.append(200);
        list.append(300);


        expect(list.search(100)?.value).toBe(100);
        expect(list.search(200)?.value).toBe(200);
        expect(list.search(300)?.value).toBe(300);
        expect(list.search(400)?.value).toBeUndefined();

    });
    test('test delete first list with 1 item',()=>{
        let list = new DoublyLinkedList();
        list.append(10);

        list.delete(10)
        expect(list.first).toBeUndefined();
        expect(list.last).toBeUndefined();

    });
    test('test delete first list with 1 item',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);
        list.delete(10);

        expect(list.first?.value).toBe(20);
        expect(list.last?.value).toBe(20);

    });
    test('test delete last',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);
        list.delete(20);

        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(10);

    });
    test('test delete last many item',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        list.delete(30);

        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(20);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(20);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(20);
        expect(iterator.next().value?.value).toBe(10);
    });
    test('test delete middle many item',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        list.delete(20);

        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(30);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(30);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(30);
        expect(iterator.next().value?.value).toBe(10);
    });
    test('test delete many middle items',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        list.append(40);
        list.append(50);

        list.delete(20);
        list.delete(30);

        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(50);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(40);
        expect(iterator.next().value?.value).toBe(50);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(50);
        expect(iterator.next().value?.value).toBe(40);
        expect(iterator.next().value?.value).toBe(10);
    });
    test('test mixed operation many  items',()=>{
        let list = new DoublyLinkedList();
        list.append(10);
        list.append(20);
        list.append(30);
        list.append(40);
        list.append(50);
        list.prepend(100);

        //[100,10,20,30,40,50]
        list.delete(10);

        //[100,20,30,40,50]
        list.delete(100);
        //[20,30,40,50]

        list.delete(50);
        //[20,30,40]
        list.delete(30);
        //[20,40]

        expect(list.first?.value).toBe(20);
        expect(list.last?.value).toBe(40);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(20);
        expect(iterator.next().value?.value).toBe(40);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(40);
        expect(iterator.next().value?.value).toBe(20);
    });
    test('test insertAfter item',()=>{
        let list = new DoublyLinkedList();
        list.append(10);

        list.insertAfter(10,50);

        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(50);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(50);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(50);
        expect(iterator.next().value?.value).toBe(10);
    });
    test('test insertAfter item may items',()=>{
        let list = new DoublyLinkedList();
        list.append(10);

        list.insertAfter(10,50);
        //[10,50];
        list.insertAfter(10,20);
        //[10,20,50]
        expect(list.first?.value).toBe(10);
        expect(list.last?.value).toBe(50);

        let iterator = list.iterator();

        expect(iterator.next().value?.value).toBe(10);
        expect(iterator.next().value?.value).toBe(20);
        expect(iterator.next().value?.value).toBe(50);

        iterator = list.reverseIterator();

        expect(iterator.next().value?.value).toBe(50);
        expect(iterator.next().value?.value).toBe(20);
        expect(iterator.next().value?.value).toBe(10);
    });
});