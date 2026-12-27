import {LinkedList} from "./LinkedList";

export default class LinkedListStack extends LinkedList{
    push(value: number) {
        this.append(value);
    }
    pop()
    {
        let last = this.last;
        this.delete(last!.value);
        return last?.value;
    }
}