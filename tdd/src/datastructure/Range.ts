export default class Range
{
    start: number;
    end: number;

    constructor(start: number, end: number) {
        this.start = start;
        this.end = end;
    }
    *iterator()
    {
        for(let i = this.start; i < this.end; i++)
        {
            yield i;
        }
    }
}