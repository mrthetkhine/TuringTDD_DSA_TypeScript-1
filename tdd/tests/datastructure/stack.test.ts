import Stack from "../../src/datastructure/Stack";
import {expect} from "@jest/globals";

describe('stack',()=>{
    test('push empty',()=>{
        let stack=new Stack<number>();
        let size = stack.size;

        stack.push(10);

        expect(stack.size).toBe(size+1);
        expect(stack.peek()).toBe(10);
    })
    test('push multiple element',()=>{
        let stack=new Stack<number>();
        let size = stack.size;

        stack.push(10);
        stack.push(20);

        expect(stack.size).toBe(size+2);
        expect(stack.peek()).toBe(20);
    });
    test('push multiple elements',()=>{
        let stack=new Stack<number>();

        for(let i=0;i<10;i++){
            stack.push(i);
            expect(stack.peek()).toBe(i);
        }
        expect(stack.size).toBe(10);
        expect(stack.peek()).toBe(9);
    });
    test('pop empty',()=>{
        let stack=new Stack<number>();

        expect(()=>{
            stack.pop();
        }).toThrow('Cannot pop when stack is empty');
    })
    test('pop single',()=>{
        let stack=new Stack<number>();

        stack.push(10);
        let size = stack.size;

        let ele = stack.pop();
        expect(stack.size).toBe(size-1);
        expect(ele).toBe(10);

    })
    test('pop multiple',()=>{
        let stack=new Stack<number>();

        for(let i=0;i<10;i++){
            stack.push(i);
        }
        for(let i=0;i<10;i++){
            expect(stack.pop()).toBe(9-i);
        }
        expect(stack.size).toBe(0);

    })
    test('test mixed behaviour',()=>{
        let stack=new Stack<number>();

        stack.push(10);
        stack.push(20);
        expect(stack.peek()).toBe(20);
        expect(stack.pop()).toBe(20);
        expect(stack.pop()).toBe(10);
        expect(stack.size).toBe(0);
        stack.push(30);
        expect(stack.peek()).toBe(30);

    })
})