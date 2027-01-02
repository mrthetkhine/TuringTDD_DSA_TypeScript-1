import {LinkedList,Node} from "./LinkedList";

export default class DoublyLinkedList extends LinkedList
{
    append(value: number) {
        let node: Node = {
            value: value,
        }
        if (!this.first) {
            super.appendFirst(node);
        }
        else
        {
            node.previous = this.last;
            (this.last as any).next = node;
            this.last = node;
        }

    }
    prepend(value: number) {
        let node: Node = {
            value: value,
        }
        if (!this.first) {
            this.appendFirst(node);
        }
        else
        {
            node.next = this.first;
            this.first.previous = node;
            this.first = node;
        }

    }
    insertAfter(previousValue:number,value:number) {

        let previousNode = this.search(previousValue);
        let node = {
            value: value,
        }
        if(previousNode)
        {
            //insert
            (node as any).previous = previousNode;
            (node as any).next = previousNode.next;

            if(previousNode== this.first && previousNode== this.last)
            {
                this.last = node;
            }
            if(previousNode.next)
            {
                (previousNode.next as any).previous = node;
            }
            previousNode.next = node;
        }
    }
    delete(item:number)
    {
        let node:Node |undefined = this.search(item);
        if(node)
        {
            if(node == this.first)
            {
                this.deleteFirstNode(node);
            }
            else if(node==this.last)
            {
                this.deleteLast(node);
            }
            else//delete middle
            {
                this.deleteMiddle(node);
            }
        }

    }

    private deleteMiddle(node: Node) {
        (node.next as any).previous = node.previous;
        (node.previous as any).next = node.next;
    }

    private deleteLast(node: Node) {
        this.last = node.previous;
        (this.last as any).next = undefined;
    }

    private deleteFirstNode(node: Node) {
        /*two case
        only one item
        there is more than one item
        */
        if (this.first == this.last)//only one
        {
            this.first = undefined;
            this.last = undefined;
        } else//more than 1 item case
        {
            let next = node?.next;
            (next as any).previous = undefined;
            this.first = node.next;
        }
    }

    *reverseIterator() {
        let current: Node | undefined = this.last;
        while (current !== undefined) {
            yield current;
            current = current.previous;
        }
    }
}