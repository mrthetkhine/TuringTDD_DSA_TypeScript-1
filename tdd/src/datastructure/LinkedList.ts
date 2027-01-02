export interface Node
{
    value :  number;
    next?:Node;
    previous?:Node;
}
export class LinkedList {
    first?: Node;
    last?: Node;

    append(value: number) {
        let node: Node = {
            value: value,
        }
        if (!this.first) {
            this.appendFirst(node);
        } else {

            (this.last as any).next = node;
            this.last = node;
        }

    }

    public appendFirst(node: Node) {
        this.first = node;
        this.last = node;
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
            this.first = node;
        }

    }

    *iterator() {
        let current: Node | undefined = this.first;
        while (current !== undefined) {
            yield current;
            current = current.next;
        }
    }
    search(item:number)
    {
        let current: Node | undefined = this.first;
        while (current !== undefined) {
            if(current.value == item) {
                return current;
            }
            current = current.next;
        }
    }
    delete(item:number)
    {
        let node:Node |undefined = this.search(item);
        if(node)
        {
            if(node == this.first)
            {
                this.first = node.next;
            }
            else if(node==this.last)
            {
                let current: Node | undefined = this.first;
                let previous: Node | undefined ;
                while (current !== undefined) {
                    if(current.value == item) {
                       //delete here
                        (previous as any).next = undefined;
                        this.last = previous;

                        //console.log('this case set last ',this.last?.value);
                        break;
                    }
                    previous = current;
                    current = current.next;
                }
            }
            else
            {
                let current: Node | undefined = this.first;
                let previous: Node | undefined ;
                while (current !== undefined) {
                    if(current.value == item) {
                        //delete here
                        (previous as any).next = current.next;

                        break;
                    }
                    previous = current;
                    current = current.next;
                }
            }
        }

    }
}