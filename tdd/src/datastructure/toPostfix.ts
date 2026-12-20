import Stack from "./Stack";

type Precedence={
    [index:string]:number,
}
let precedences:Precedence ={
    '+':1,
    '-':1,
    '*':2,
    '/':2
}
function isSamePrecedence(op1:string,op2:string):boolean{
    let prece1 = precedences[op1]
    let prece2 = precedences[op2];
    return prece1 == prece2;
}
function isHigherPrecedence(op1:string,op2:string):boolean{
    let prece1 = precedences[op1]
    let prece2 = precedences[op2];
    return prece1 > prece2;
}
let operators = ['+','-','*','/']
export function isOperator(ch:string)
{
    return operators.includes(ch);
}
function isVariable(ch:string)
{
    return !isOperator(ch) && ch !==')' && ch!=='(';
}
export default function toPostfix(infix:string):string
{
    let stack = new Stack<string>();
    let postFix="";

    for(let i=0;i<infix.length;i++)
    {
        let ch = infix.charAt(i);
        if(isVariable(ch))
        {
            postFix+=ch;
        }
        else if(isOperator(ch))
        {
            if(stack.isEmpty())
            {
                stack.push(ch);
            }
            else if(isSamePrecedence(ch,stack.peek()))
            {
                while(isSamePrecedence(ch,stack.peek()))
                {
                    postFix+= stack.pop();
                }
                stack.push(ch);
            }else if(isHigherPrecedence(stack.peek(),ch))
            {
                while(isHigherPrecedence(stack.peek(),ch))
                {
                    console.log(stack.peek(), ' > ch ',ch ,'pop ');
                    postFix+= stack.pop();
                }
                stack.push(ch);
            }
            else//ch > stack.peek
            {
                console.log('This case');
                stack.push(ch);
            }

        }
        else if(ch== '(')
        {
            stack.push(ch);
        }
        else if(ch==')')
        {
            while(stack.peek()!= '(')
            {
                postFix+= stack.pop();
            }
            stack.pop();//pop (
        }
    }
    while(!stack.isEmpty())
    {
        postFix+= stack.pop();
    }
    return postFix;
}